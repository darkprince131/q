"use client";
import { useRef, useState } from "react";
import { motion } from "motion/react";

export function Tabs({ labels, panels }: { labels: string[]; panels: React.ReactNode[] }) {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div>
      <div role="tablist" aria-label="Software solutions" className="mb-10 flex flex-col gap-1 rounded-[28px] bg-surface-2 p-1.5 lg:flex-row lg:rounded-full"
        onKeyDown={(e) => {
          const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (d) { const k = (i + d + labels.length) % labels.length; setI(k); refs.current[k]?.focus(); }
        }}>
        {labels.map((l, k) => (
          <button key={l} ref={(el) => { refs.current[k] = el; }} role="tab" id={`tab-${k}`} aria-controls={`panel-${k}`} aria-selected={k === i} tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}
            className={`relative min-h-[56px] flex-1 cursor-pointer rounded-full px-5 text-left text-[1rem] font-semibold transition-colors lg:whitespace-nowrap lg:px-3 lg:text-center xl:text-[1.02rem] ${k === i ? "text-surface" : "text-ink-dim hover:text-ink"}`}>
            {k === i && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 320, damping: 32 }} />}
            <span className="relative">{l}</span>
          </button>
        ))}
      </div>
      {panels.map((p, k) => <div key={k} role="tabpanel" id={`panel-${k}`} aria-labelledby={`tab-${k}`} hidden={k !== i}>{p}</div>)}
    </div>
  );
}
