"use client";
import { motion, useScroll } from "motion/react";
export function ReadBar() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-1 origin-left" style={{ scaleX: scrollYProgress, background: "var(--grad)" }} />;
}
