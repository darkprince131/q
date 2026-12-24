"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Play } from "@phosphor-icons/react";

/* Opens from the Q's inner circle to a full frame as it scrolls in. */
export function VideoStage() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [play, setPlay] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 92%", "center 58%"] });
  const x = useTransform(scrollYProgress, [0, 1], [33, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [12, 0]);
  const r = useTransform(scrollYProgress, [0, 0.55, 1], [440, 260, 28]);
  const clip = useMotionTemplate`inset(${y}% ${x}% round ${r}px)`;
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

  return (
    <section className="section">
      <div className="wrap">
        <h2 className="t-xl max-w-[14ch]">Your IT Ecosystem, Engineered</h2>
        <p className="lead mt-6">
          Watch this brief demo to understand how QudraGen becomes your single, strategic partner, eliminating the logistical trap of multiple vendors.
        </p>
        <motion.div ref={ref} className="relative mt-14 aspect-video overflow-hidden bg-surface-2" style={{ clipPath: reduce || play ? "inset(0 round 28px)" : clip }}>
          {play ? (
            <iframe className="absolute inset-0 h-full w-full" src="https://www.youtube-nocookie.com/embed/zRYD3itXK-E?autoplay=1&rel=0" title="Qudragen demo video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          ) : (
            <button type="button" onClick={() => setPlay(true)} aria-label="Play the Qudragen demo video" className="group absolute inset-0 cursor-pointer">
              <motion.span className="absolute inset-0 block" style={{ scale: reduce ? 1 : scale }}>
                <Image src="/photo/demo.jpg" alt="" fill sizes="(max-width: 1400px) 100vw, 1280px" className="object-cover" />
              </motion.span>
              <span className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-surface text-accent transition-transform duration-500 ease-out group-hover:scale-110 md:h-32 md:w-32">
                <Play size={42} weight="fill" />
              </span>
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
