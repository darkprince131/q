import Image from "next/image";
import Link from "next/link";
import { InstagramLogo, LinkedinLogo, ThreadsLogo, WhatsappLogo, XLogo, YoutubeLogo } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "@/components/brand/Mark";
import { SERVICES, SITE } from "@/lib/content";

const SOCIALS = [
  { href: "https://www.linkedin.com/company/qudragen/", label: "LinkedIn", Icon: LinkedinLogo },
  { href: "https://x.com/qudragen", label: "X", Icon: XLogo },
  { href: "https://www.youtube.com/@qudragen", label: "YouTube", Icon: YoutubeLogo },
  { href: "https://www.instagram.com/qudragen", label: "Instagram", Icon: InstagramLogo },
  { href: "https://www.threads.com/@qudragen", label: "Threads", Icon: ThreadsLogo },
  { href: SITE.whatsapp, label: "WhatsApp", Icon: WhatsappLogo },
];
const MENU = [["/about", "About"], ["/partners", "Partners"], ["/blog", "Blog"], ["/resource-center", "Resource Center"], ["/contact", "Contact"]];
const a = "text-[#c3d8e1] no-underline transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="on-deep bg-deep pb-10 pt-20 text-[#c3d8e1]">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1.1fr_.7fr]">
          <div>
            <div className="text-[#f4fafc]"><Logo mono /></div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {SITE.offices.map((o) => (
                <address key={o.city} className="not-italic leading-relaxed">{o.lines[0]}<br />{o.lines[1]}</address>
              ))}
            </div>
            <p className="mt-6"><a className={`${a} inline-block py-1.5`} href={`mailto:${SITE.email}`}>{SITE.email}</a><br /><a className={`${a} inline-block py-1.5`} href={`tel:${SITE.tel}`}>{SITE.phone}</a></p>
          </div>
          <nav aria-label="Services">
            <h2 className="text-[1.15rem] tracking-[-0.01em] text-[#f4fafc]">Services</h2>
            <ul className="mt-3 space-y-0.5">{SERVICES.map((s) => <li key={s.slug}><Link className={`${a} inline-block py-1.5`} href={`/${s.slug}`}>{s.nav}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Menu">
            <h2 className="text-[1.15rem] tracking-[-0.01em] text-[#f4fafc]">Menu</h2>
            <ul className="mt-3 space-y-0.5">{MENU.map(([h, l]) => <li key={h}><Link className={`${a} inline-block py-1.5`} href={h}>{l}</Link></li>)}</ul>
          </nav>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-8">
          <div className="flex flex-wrap gap-2 sm:gap-2.5">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer noopener" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full bg-[#123546] sm:h-12 sm:w-12 text-[#e4f1f6] transition-colors hover:bg-[#f4fafc] hover:text-deep"><Icon size={21} /></a>
            ))}
          </div>
          <div className="flex items-center gap-8">
            <Image src="/recognition/startup-india-footer.webp" alt="Startup India" width={150} height={33} />
            <Image src="/recognition/iso-white.webp" alt="ISO 9001:2015" width={62} height={60} />
          </div>
        </div>
        <p className="mt-10 flex flex-wrap items-center gap-x-7 text-[.95rem] text-[#9db8c4]"><span>&copy; {new Date().getFullYear()} by Qudragen Consultancy.</span><Link className={`${a} py-2.5`} href="/terms-and-conditions">Terms and Conditions</Link></p>
      </div>
    </footer>
  );
}
