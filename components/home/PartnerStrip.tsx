import Image from "next/image";
import Link from "next/link";
import { PARTNERS } from "@/lib/content";

export function PartnerStrip() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-16 pr-16" aria-hidden={hidden || undefined}>
      {PARTNERS.map((p) => {
        /* Equal optical area, so a square mark never dwarfs a wide wordmark. */
        const k = Math.sqrt(5200 / (p.w * p.h));
        return <li key={p.slug} className="shrink-0"><Image src={`/partners/${p.slug}.webp`} alt={hidden ? "" : p.name} width={Math.round(p.w * k)} height={Math.round(p.h * k)} /></li>;
      })}
    </ul>
  );
  return (
    <section aria-labelledby="partners-h" className="bg-surface py-14">
      <div className="wrap mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <h2 id="partners-h" className="t-md">Our Partners</h2>
        <Link href="/partners" className="tlink">View our Partners</Link>
      </div>
      <div className="marquee-wrap overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee flex w-max">{row(false)}{row(true)}</div>
      </div>
    </section>
  );
}
