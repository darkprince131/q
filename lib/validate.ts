/* Shared by the browser form and the API route, so both apply the same rules. */
export type Field = { name: string; label: string; type?: "email" | "tel"; auto?: string; half?: boolean; options?: string[]; area?: boolean; optional?: boolean };
export type Consent = { text: string; link?: { label: string; href: string }; optional?: boolean };
export type FormId = "contact" | "partner";

/** Bots fill this hidden field in. People never see it. */
export const TRAP = "website";
export const maxLength = (f: Field) => (f.area ? 4000 : 160);

export function validate(fields: Field[], consents: Consent[], get: (name: string) => unknown): Record<string, string> {
  const bad: Record<string, string> = {};
  fields.forEach((f) => {
    const raw = get(f.name);
    const v = typeof raw === "string" ? raw.trim() : "";
    if (!v) { if (!f.optional) bad[f.name] = `${f.label} is required.`; }
    else if (v.length > maxLength(f)) bad[f.name] = `${f.label} is too long. Keep it under ${maxLength(f)} characters.`;
    else if (f.type === "email" && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(v)) bad[f.name] = "Enter a full email address, like name@company.com.";
    else if (f.type === "tel" && v.replace(/\D/g, "").length < 8) bad[f.name] = "Enter a phone number with area or country code.";
    else if (f.options && !f.options.includes(v)) bad[f.name] = "Choose one of the listed options.";
  });
  consents.forEach((c, i) => { if (!c.optional && !get(`consent${i}`)) bad[`consent${i}`] = "Please tick this box to continue."; });
  return bad;
}
