"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/* The mark's two open rings, drawn by scroll position. */
export function Rings({ className = "", stroke = "url(#rings-g)", w = 16 }: { className?: string; stroke?: string; w?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 45%"] });
  const a = useTransform(scrollYProgress, [0.1, 0.9], reduce ? [0.82, 0.82] : [0, 0.82]);
  const b = useTransform(scrollYProgress, [0.25, 1], reduce ? [0.8, 0.8] : [0, 0.8]);
  const r = useTransform(scrollYProgress, [0, 1], [-70, 0]);
  return (
    <div ref={ref} className={`aspect-square ${className}`} aria-hidden>
    <svg viewBox="0 0 500 500" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id="rings-g" gradientUnits="userSpaceOnUse" x1="20" y1="250" x2="480" y2="250">
          <stop stopColor="#0aa596" /><stop offset="1" stopColor="#0a78b8" />
        </linearGradient>
      </defs>
      <motion.g style={{ rotate: reduce ? 0 : r, transformOrigin: "250px 250px" }} stroke={stroke} strokeWidth={w}>
        <motion.circle cx="250" cy="250" r="236" style={{ pathLength: a }} />
        <motion.circle cx="250" cy="250" r="196" style={{ pathLength: b }} />
      </motion.g>
    </svg>
    </div>
  );
}
