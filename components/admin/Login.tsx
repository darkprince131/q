"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Mark";

export function Login() {
  const router = useRouter();
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function go(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/admin/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: new FormData(e.currentTarget).get("password") }) });
      if (r.ok) { router.refresh(); return; }
      setErr((await r.json()).error);
    } catch { setErr("No connection. Check your internet and try again."); }
    setBusy(false);
  }
  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-[460px] flex-col justify-center px-5 py-12">
      <Logo id="qg-login" />
      <form onSubmit={go} className="panel mt-8 bg-surface p-7 sm:p-9">
        <h1 className="t-lg">Blog editor</h1>
        <label htmlFor="password" className="mb-2 mt-7 block font-medium">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required autoFocus className="field" aria-invalid={!!err} aria-describedby="login-err" />
        <p id="login-err" role="alert" className="mt-2 min-h-6 text-[.95rem] text-[#a3211a]">{err}</p>
        <button className="btn btn-main mt-3 w-full justify-center" aria-disabled={busy}>{busy ? "Signing in" : "Sign in"}</button>
      </form>
    </div>
  );
}
