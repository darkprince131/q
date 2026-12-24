import nodemailer from "nodemailer";
import { SITE } from "@/lib/content";
import { FORMS } from "@/lib/forms";
import { clientIp, limiter, readJson, reply, sameOrigin } from "@/lib/http";
import { TRAP, validate, type FormId } from "@/lib/validate";

export const runtime = "nodejs";

const MAX_BYTES = 20_000;
const limited = limiter(5, 10 * 60_000);

export async function POST(request: Request) {
  /* Only accept posts made from the site's own pages. */
  if (!sameOrigin(request)) return reply(403, { error: "origin" });
  const data = await readJson(request, MAX_BYTES);
  if (data instanceof Response) return data;

  const id = data.form;
  if (typeof id !== "string" || !Object.hasOwn(FORMS, id)) return reply(400, { error: "form" });
  const form = FORMS[id as FormId];

  /* Tell bots it worked, send nothing. */
  if (data[TRAP]) return reply(200, { ok: true });

  const errors = validate(form.fields, form.consents, (n) => data[n]);
  if (Object.keys(errors).length) return reply(422, { errors });

  if (limited(clientIp(request))) return reply(429, { error: "rate" });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (!SMTP_HOST) {
    console.error("enquiry: SMTP_HOST is not set, see .env.example");
    return reply(503, { error: "unconfigured" });
  }

  const value = (n: string) => String(data[n] ?? "").trim();
  const email = value(form.fields.find((f) => f.type === "email")!.name);
  const text = [
    ...form.fields.map((f) => `${f.label}: ${value(f.name) || "(not given)"}`),
    ...form.consents.map((c, i) => `${data[`consent${i}`] ? "Agreed" : "NOT agreed"}: ${[c.text, c.link?.label].filter(Boolean).join(" ")}`),
    "",
    `Sent from ${SITE.url} on ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST`,
  ].join("\n");

  try {
    const port = Number(SMTP_PORT ?? 465);
    await nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000,
    }).sendMail({ from: { name: "Qudragen website", address: ENQUIRY_FROM ?? SMTP_USER ?? SITE.email }, to: ENQUIRY_TO ?? SITE.email, replyTo: email, subject: form.subject, text });
  } catch (e) {
    console.error("enquiry: mail failed", (e as { code?: string }).code ?? "unknown");
    return reply(502, { error: "mail" });
  }
  return reply(200, { ok: true });
}
