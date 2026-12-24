import type { Metadata } from "next";
import Image from "next/image";
import { DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { Closing } from "@/components/layout/Closing";

export const metadata: Metadata = { title: "Resource Center | Qudragen", description: "Download Qudragen whitepapers on multi-factor authentication for enterprise Wi-Fi and secure SAP access through SD-WAN.", alternates: { canonical: "/resource-center" } };

const PAPERS = [
  { tag: "MFA for Enterprise", t: "A Practical Guide to Multi-Factor Authentication for Enterprise Wi-Fi", img: "/photo/wp-mfa.webp", pdf: "/docs/mfa-for-enterprise-wifi.pdf", size: "527 KB" },
  { tag: "SD-WAN", t: "Secure SAP Access Through SD-WAN with Hybrid Connectivity", img: "/photo/wp-sdwan.webp", pdf: "/docs/secure-sap-access-through-sd-wan.pdf", size: "614 KB" },
];

export default function Resources() {
  return (
    <main id="main" className="pt-[130px] lg:pt-[156px]">
      <div className="wrap pb-28">
        <h1 className="t-page"><span className="line"><span>Resource Center</span></span></h1>
        <div className="mt-14 grid gap-x-10 gap-y-16 lg:grid-cols-2">
          {PAPERS.map((p, i) => (
            <Reveal key={p.pdf} delay={i * 0.1} className={i ? "lg:mt-24" : ""}>
              <a href={p.pdf} download className="group block text-ink no-underline">
                <span className="panel relative block aspect-video"><Image src={p.img} alt="" fill priority={!i} sizes="(max-width:1024px) 100vw, 640px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" /></span>
                <span className="dim mt-7 block">Whitepaper, {p.tag}</span>
                <span className="t-lg mt-2 block font-[550] leading-[1.15] tracking-[-0.012em]">{p.t}</span>
                <span className="btn btn-main mt-7">Download Whitepaper <DownloadSimple size={19} weight="bold" /></span>
                <span className="dim ml-4 text-[.95rem]">PDF, {p.size}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
      <Closing line="In today's complex digital landscape, simplicity is power." />
    </main>
  );
}
