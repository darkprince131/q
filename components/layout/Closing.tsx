import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Rings } from "@/components/motion/Rings";
import { Reveal } from "@/components/motion/Reveal";

/* Last word before the footer. The rings close as it scrolls in. */
export function Closing({ line, label = "Contact Us" }: { line: string; label?: string }) {
  return (
    <section className="wrap pb-20 pt-6 md:pb-28">
      <div className="panel on-deep relative bg-accent-deep px-7 py-16 text-[#f4fafc] md:px-16 md:py-28">
        <Rings className="absolute -right-[24%] top-1/2 w-[82%] -translate-y-1/2 opacity-60 md:-right-[6%] md:w-[46%]" stroke="#2f9fc4" w={22} />
        <Reveal className="relative">
          <h2 className="t-xl max-w-[17ch]">{line}</h2>
          <Link href="/contact" className="btn btn-light mt-10">{label} <ArrowRight size={18} weight="bold" /></Link>
        </Reveal>
      </div>
    </section>
  );
}
