"use client";
import { MotionConfig } from "motion/react";

/* Movement and layout animations switch off for visitors who ask for reduced motion. */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
