"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

/* The company's own paragraph, inked in at reading pace. */
export function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 82%", "end 52%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="text-[clamp(1.45rem,2.75vw,2.6rem)] font-medium leading-[1.3] tracking-[-0.018em]">
      {words.map((w, i) => <Word key={i} p={scrollYProgress} a={i / words.length} b={Math.min(1, (i + 5) / words.length)}>{w}</Word>)}
    </p>
  );
}
function Word({ children, p, a, b }: { children: string; p: MotionValue<number>; a: number; b: number }) {
  const reduce = useReducedMotion();
  const o = useTransform(p, [a, b], [0.16, 1]);
  return <><motion.span style={{ opacity: reduce ? 1 : o }}>{children}</motion.span>{" "}</>;
}
