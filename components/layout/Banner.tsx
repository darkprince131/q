"use client";

import { ArrowRight, LinkedinLogo, X } from "@phosphor-icons/react";
import { ANNOUNCEMENT, BANNER_KEY } from "@/lib/announcement";

/* Announcement bar attached under the nav. Visibility lives in CSS through
   html[data-bar], set before first paint, so a closed bar never flashes. */
export function Banner() {
  const close = () => {
    document.documentElement.dataset.bar = "off";
    try { localStorage.setItem(BANNER_KEY, ANNOUNCEMENT.id); } catch { /* storage blocked: stays closed for this visit */ }
  };
  return (
    <aside aria-label="Announcement" className="bar on-deep bg-accent text-surface">
      <div className="wrap flex h-[var(--bar)] items-center gap-2">
        <a href={ANNOUNCEMENT.href} target="_blank" rel="noreferrer noopener" className="group flex h-full min-w-0 flex-1 items-center gap-2.5 text-[clamp(13px,4vw,15px)] font-medium text-surface no-underline sm:justify-center sm:text-[16px]">
          <LinkedinLogo size={22} weight="fill" className="shrink-0" aria-hidden />
          <span className="truncate sm:hidden">{ANNOUNCEMENT.short}</span>
          <span className="hidden truncate sm:block">{ANNOUNCEMENT.text}</span>
          <span className="hidden shrink-0 underline underline-offset-4 md:block">{ANNOUNCEMENT.cta}</span>
          <ArrowRight size={16} weight="bold" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          <span className="sr-only">(opens LinkedIn in a new tab)</span>
        </a>
        <button type="button" onClick={close} aria-label="Close announcement" className="-mr-2.5 grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:bg-accent-deep"><X size={18} weight="bold" /></button>
      </div>
    </aside>
  );
}
