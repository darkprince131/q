"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle, PaperPlaneTilt } from "@phosphor-icons/react";
import { maxLength, TRAP, validate, type Consent, type Field, type FormId } from "@/lib/validate";

/* Posts to /api/enquiry. If the server cannot deliver, the visitor keeps
   everything they typed and can send it by email or WhatsApp instead. */
export function EnquiryForm({ id, fields, consents, subject, to, whatsapp }: { id: FormId; fields: Field[]; consents: Consent[]; subject: string; to: string; whatsapp: string }) {
  const [err, setErr] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [failed, setFailed] = useState<{ why: string; body: string } | null>(null);
  const done = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (state === "sent") done.current?.focus(); }, [state]);

  function show(form: HTMLFormElement, bad: Record<string, string>) {
    setErr(bad);
    const first = Object.keys(bad)[0];
    if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
    return !!first;
  }

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    setFailed(null);
    if (show(form, validate(fields, consents, (n) => d[n]))) return;
    setState("sending");
    let status = 0;
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, form: id }) });
      if (r.ok) { setState("sent"); return; }
      status = r.status;
      if (status === 422) { setState("idle"); show(form, (await r.json()).errors ?? {}); return; }
    } catch { /* offline or blocked: handled below */ }
    setState("idle");
    setFailed({
      why: status === 429 ? "Several enquiries came from this connection in a short time." : "We could not send your enquiry just now.",
      body: fields.map((f) => `${f.label}: ${String(d[f.name] ?? "").trim()}`).join("\n"),
    });
  }

  if (state === "sent") return (
    <div role="status">
      <CheckCircle size={52} weight="light" className="text-accent" />
      <h3 ref={done} tabIndex={-1} className="t-lg mt-5 !outline-none">Thank you. We have your enquiry.</h3>
      <p className="lead mt-4">Our team will reply using the contact details you gave us.</p>
      <button type="button" className="btn btn-soft mt-8" onClick={() => setState("idle")}>Send another enquiry</button>
    </div>
  );

  return (
    <form onSubmit={send} noValidate className="grid gap-6 sm:grid-cols-2">
      {fields.map((f) => {
        const p = { id: f.name, name: f.name, className: "field", required: !f.optional, "aria-invalid": !!err[f.name], "aria-describedby": err[f.name] ? `${f.name}-e` : undefined };
        return (
          <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
            <label htmlFor={f.name} className="mb-2 block font-medium">{f.label}{f.optional && <span className="dim font-normal"> (optional)</span>}</label>
            {f.options ? <select {...p} defaultValue=""><option value="" disabled>Choose an option</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
              : f.area ? <textarea {...p} rows={5} maxLength={maxLength(f)} /> : <input {...p} type={f.type ?? "text"} autoComplete={f.auto} maxLength={maxLength(f)} />}
            {err[f.name] && <p id={`${f.name}-e`} className="mt-2 text-[.95rem] text-[#a3211a]">{err[f.name]}</p>}
          </div>
        );
      })}
      {consents.map((c, i) => (
        <div key={c.text} className="sm:col-span-2">
          <label className="flex cursor-pointer gap-3.5 text-[1rem] leading-normal"><input type="checkbox" name={`consent${i}`} required={!c.optional} aria-invalid={!!err[`consent${i}`]} aria-describedby={err[`consent${i}`] ? `consent${i}-e` : undefined} className="mt-0.5 h-[22px] w-[22px] shrink-0 accent-accent" /><span>{c.text}{c.optional && <span className="dim"> (optional)</span>}{c.link && <> <Link href={c.link.href} target="_blank" className="text-accent underline underline-offset-[3px]">{c.link.label}</Link>.</>}</span></label>
          {err[`consent${i}`] && <p id={`consent${i}-e`} className="mt-2 text-[.95rem] text-[#a3211a]">{err[`consent${i}`]}</p>}
        </div>
      ))}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden"><label>Website<input name={TRAP} tabIndex={-1} autoComplete="off" /></label></div>
      {failed && (
        <div role="alert" className="rounded-[14px] bg-surface-2 p-5 sm:col-span-2">
          <p className="font-medium">{failed.why} Your details are still in the form.</p>
          <p className="dim mt-1">Try again, or send the same message another way:</p>
          <p className="mt-3 flex flex-wrap gap-x-7 gap-y-1">
            <a className="tlink min-h-11" href={`mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(failed.body)}`}>Email us</a>
            <a className="tlink min-h-11" target="_blank" rel="noreferrer noopener" href={`${whatsapp}&text=${encodeURIComponent(`${subject}\n${failed.body}`)}`}>WhatsApp us</a>
          </p>
        </div>
      )}
      <div className="sm:col-span-2"><button type="submit" className="btn btn-main aria-disabled:opacity-70" aria-disabled={state === "sending"}>{state === "sending" ? "Sending" : "Submit"} <PaperPlaneTilt size={18} weight="bold" /></button></div>
    </form>
  );
}
