"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight, CloudArrowUp, Code, Headset, HardDrives, ShieldCheck, UsersThree } from "@phosphor-icons/react";

type S = { slug: string; homeTitle: string; homeText: string };
const ICONS = [HardDrives, CloudArrowUp, Code, ShieldCheck, UsersThree, Headset];
const STEP = 60;

/* Six services on one ring. Scrolling turns the ring; the service that
   reaches the reading position opens. On small screens it is a list. */
export function ServiceDial({ services }: { services: S[] }) {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = services.length;
  const reduce = useReducedMotion();
  /* Hold each service, then turn quickly to the next. */
  const stops = useTransform(scrollYProgress, (v) => {
    const f = Math.min(n - 1, Math.max(0, v * n - 0.5));
    if (reduce) return -Math.round(f) * STEP;
    const b = Math.floor(f), t = f - b;
    const e = t < 0.3 ? 0 : t > 0.7 ? 1 : (t - 0.3) / 0.4;
    return -(b + e * e * (3 - 2 * e)) * STEP;
  });
  const turn = useSpring(stops, reduce ? { stiffness: 10000, damping: 1000 } : { stiffness: 120, damping: 24 });
  const back = useTransform(turn, (v) => -v);
  useMotionValueEvent(scrollYProgress, "change", (v) => setI(Math.min(n - 1, Math.max(0, Math.round(v * n - 0.5)))));

  const go = (k: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + ((k + 0.5) / n) * (el.offsetHeight - innerHeight), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="services" ref={ref} className="bg-surface-2 lg:h-[560vh]">
      {/* Large screens: the dial */}
      <div className="sticky top-0 hidden h-[100dvh] pt-[var(--bar)] items-center overflow-hidden lg:flex">
        <div className="wrap grid grid-cols-[1fr_1fr] items-center gap-[9vw]">
          <div className="relative mx-auto mt-[60px] aspect-square w-[min(41vw,calc(72dvh-var(--bar)))]">
            <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
              <defs><linearGradient id="dial-g" x1="0" y1=".4" x2="1" y2=".6"><stop stopColor="#0aa596" /><stop offset="1" stopColor="#0a78b8" /></linearGradient></defs>
              <circle cx="250" cy="250" r="222" stroke="#b7ccd5" strokeWidth="2" />
              <motion.circle cx="250" cy="250" r="222" stroke="url(#dial-g)" strokeWidth="9" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
            </svg>
            <div className="q-shape absolute inset-[17%] bg-surface">
              {services.map((s, k) => (
                <Image key={s.slug} src={`/photo/${s.slug}-1.webp`} alt="" fill sizes="36vw" className={`object-cover transition-all duration-700 ease-out ${k === i ? "scale-100 opacity-100" : "scale-[1.18] opacity-0"}`} />
              ))}
            </div>
            <motion.div className="absolute inset-0" style={{ rotate: turn }}>
              {services.map((s, k) => {
                const Icon = ICONS[k];
                return (
                  <div key={s.slug} className="absolute inset-0" style={{ transform: `rotate(${k * STEP}deg)` }}>
                    <div className="absolute left-[94.4%] top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div style={{ transform: `rotate(${-k * STEP}deg)` }}>
                        <motion.button type="button" onClick={() => go(k)} aria-label={s.homeTitle} aria-current={k === i} style={{ rotate: back }}
                          className={`grid h-[74px] w-[74px] cursor-pointer place-items-center rounded-full transition-[background-color,color,scale] duration-500 ${k === i ? "scale-115 bg-accent text-surface" : "bg-surface text-ink-dim hover:text-accent"}`}>
                          <Icon size={31} weight={k === i ? "fill" : "regular"} />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
          <div className="mt-[60px]">
            <h2 className="t-md text-ink-dim">Our Services</h2>
            <div className="mt-6 grid">
              {services.map((s, k) => (
                <div key={s.slug} inert={k !== i} className={`col-start-1 row-start-1 transition-all ease-out ${k === i ? "translate-y-0 opacity-100 delay-150 duration-700" : `${k < i ? "-translate-y-8" : "translate-y-8"} opacity-0 duration-300`}`}>
                  <h3 className="t-xl !leading-[1.08] !tracking-[-0.012em]">{s.homeTitle}</h3>
                  <p className="lead mt-6">{s.homeText}</p>
                  <Link href={`/${s.slug}`} className="btn btn-main mt-9">Read More <ArrowRight size={18} weight="bold" /></Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Small screens: the same six, read in order */}
      <div className="wrap py-20 lg:hidden">
        <h2 className="t-xl">Our Services</h2>
        <ul className="mt-10 grid gap-14 sm:grid-cols-2 sm:gap-x-8">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/${s.slug}`} className="group block text-ink no-underline">
                <div className="q-shape relative aspect-square w-[72%]"><Image src={`/photo/${s.slug}-1.webp`} alt="" fill sizes="70vw" className="object-cover" /></div>
                <h3 className="mt-6 text-[1.6rem]">{s.homeTitle}</h3>
                <p className="dim mt-3">{s.homeText}</p>
                <span className="tlink mt-4">Read More</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
