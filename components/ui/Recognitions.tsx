import Image from "next/image";
import { RECOGNITIONS } from "@/lib/content";
import { Reveal } from "@/components/motion/Reveal";

export function RecognitionLogos() {
  return (
    <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-12 md:grid-cols-3 lg:gap-x-16 lg:gap-y-16">
      {RECOGNITIONS.map((r, i) => {
        const k = Math.sqrt(15500 / (r.w * r.h));
        return <li key={r.src}><Reveal delay={(i % 3) * 0.08}><Image src={r.src} alt={r.alt} width={Math.round(r.w * k)} height={Math.round(r.h * k)} className="mix-blend-multiply" /></Reveal></li>;
      })}
    </ul>
  );
}
