import type { Metadata } from "next";
import { EnvelopeSimple, MapPin, Phone, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { META, SITE } from "@/lib/content";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FORMS } from "@/lib/forms";

export const metadata: Metadata = { ...META.contact, alternates: { canonical: "/contact" } };
const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const big = "text-[clamp(1.3rem,2vw,1.75rem)] font-medium tracking-[-0.015em] text-ink no-underline transition-colors hover:text-accent";

export default function Contact() {
  return (
    <main id="main" className="wrap grid gap-16 pb-28 pt-[130px] lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:pt-[156px]">
      <div>
        <h1 className="t-page"><span className="line"><span>Get in Touch</span></span></h1>
        <ul className="fade-up mt-12 space-y-7" style={{ ["--d" as string]: ".2s" }}>
          <li className="flex items-center gap-4"><Phone size={28} weight="light" className="shrink-0 text-accent" /><a className={big} href={`tel:${SITE.tel}`}>{SITE.phone}</a></li>
          <li className="flex items-center gap-4"><EnvelopeSimple size={28} weight="light" className="shrink-0 text-accent" /><a className={big} href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          <li className="flex items-center gap-4"><WhatsappLogo size={28} weight="light" className="shrink-0 text-accent" /><a className={big} href={SITE.whatsapp} target="_blank" rel="noreferrer noopener">WhatsApp</a></li>
        </ul>
        <div className="fade-up mt-14 grid gap-10 sm:grid-cols-2" style={{ ["--d" as string]: ".32s" }}>
          {SITE.offices.map((o) => (
            <address key={o.city} className="not-italic">
              <h2 className="text-[1.5rem]">{o.city}</h2>
              <p className="dim mt-3">{o.lines[0]}<br />{o.lines[1]}</p>
              <a className="tlink mt-4" href={map(o.lines.join(" "))} target="_blank" rel="noreferrer noopener"><MapPin size={18} weight="bold" />Open in Maps</a>
            </address>
          ))}
        </div>
      </div>
      <div className="panel fade-up bg-surface has-[[role=status]]:[&>h2]:hidden p-6 sm:p-10 lg:p-12" style={{ ["--d" as string]: ".2s" }}>
        <h2 className="t-lg mb-9">Please enter your details</h2>
        <EnquiryForm id="contact" to={SITE.email} whatsapp={SITE.whatsapp} {...FORMS.contact} />
      </div>
    </main>
  );
}
