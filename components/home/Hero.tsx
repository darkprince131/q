import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Mark3D } from "@/components/brand/Mark3D";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100dvh-var(--bar))] flex-col overflow-hidden lg:justify-center">
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(60% 70% at 78% 46%, #cfe9ec 0%, transparent 70%), radial-gradient(40% 50% at 100% 100%, #c9dff0 0%, transparent 70%)" }} />
      <Mark3D className="mt-[76px] h-[calc(42dvh-var(--bar))] w-full lg:absolute lg:-right-[5%] lg:top-0 lg:mt-0 lg:h-full lg:w-[62%]" />
      <div className="wrap relative pb-14 lg:pb-0 lg:pt-16">
        <h1 className="t-hero">
          <span className="line"><span>One Partner.</span></span>
          <span className="line"><span style={{ ["--d" as string]: ".12s" }}>Infinite Possibilities.</span></span>
        </h1>
        <p className="lead fade-up mt-6 !max-w-[43ch]" style={{ ["--d" as string]: ".45s" }}>
          Qudragen Consultancy delivers enterprise IT infrastructure, cloud solutions, and cybersecurity services across India.
        </p>
        <div className="fade-up mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: ".6s" }}>
          <Link href="/contact" className="btn btn-main">Contact Us <ArrowRight size={18} weight="bold" /></Link>
          <Link href="#services" className="btn btn-soft">Our Services</Link>
        </div>
      </div>
    </section>
  );
}
