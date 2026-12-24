"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CaretDown, List, X } from "@phosphor-icons/react";
import { Logo } from "@/components/brand/Mark";
import { Banner } from "@/components/layout/Banner";

type NavService = { slug: string; nav: string };
const RES = [{ href: "/blog", label: "Blog" }, { href: "/resource-center", label: "Resource Center" }];

export function Nav({ services }: { services: NavService[] }) {
  const path = usePathname();
  const reduce = useReducedMotion();
  const [menu, setMenu] = useState<null | "services" | "resources">(null);
  const [hot, setHot] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [solid, setSolid] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSolid(!e.isIntersecting));
    if (sentinel.current) io.observe(sentinel.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => { setMenu(null); setMobile(false); }, [path]);
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(null); setMobile(false); } };
    addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", key); };
  }, [mobile]);

  const open = (m: "services" | "resources") => { clearTimeout(timer.current); setMenu(m); };
  const close = () => { timer.current = setTimeout(() => setMenu(null), 160); };
  const on = (href: string) => (path === href ? "text-accent" : "text-ink hover:text-accent");
  const item = "flex h-11 items-center gap-1.5 rounded-full px-4 text-[16px] font-medium no-underline transition-colors";
  const inService = services.some((s) => path === `/${s.slug}`);
  const inRes = path.startsWith("/blog") || path.startsWith("/post") || path === "/resource-center";

  return (
    <>
      <div ref={sentinel} aria-hidden className="absolute top-0 h-4 w-px" />
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-200 ${solid || menu || mobile ? "bg-bg shadow-[0_1px_0_#c8d8df]" : ""}`}>
        <div className="wrap relative flex h-[76px] items-center justify-between">
          <Link href="/" aria-label="Qudragen Consultancy, home" className="no-underline"><Logo id="qg-nav" /></Link>

          <nav aria-label="Main" className="hidden items-center lg:flex">
            <Link href="/about" className={`${item} ${on("/about")}`}>About</Link>
            <div onPointerEnter={() => open("services")} onPointerLeave={close}>
              <button type="button" className={`${item} cursor-pointer ${inService ? "text-accent" : ""}`} aria-expanded={menu === "services"} onClick={() => setMenu(menu === "services" ? null : "services")}>
                Services <CaretDown size={14} weight="bold" className={`transition-transform duration-300 ${menu === "services" ? "rotate-180" : ""}`} />
              </button>
            </div>
            <Link href="/partners" className={`${item} ${on("/partners")}`}>Partners</Link>
            <div className="relative" onPointerEnter={() => open("resources")} onPointerLeave={close}>
              <button type="button" className={`${item} cursor-pointer ${inRes ? "text-accent" : ""}`} aria-expanded={menu === "resources"} onClick={() => setMenu(menu === "resources" ? null : "resources")}>
                Resources <CaretDown size={14} weight="bold" className={`transition-transform duration-300 ${menu === "resources" ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {menu === "resources" && (
                  <motion.div initial={{ opacity: 0, y: reduce ? 0 : -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}
                    className="absolute right-0 top-[60px] w-60 rounded-[28px] bg-surface p-3 shadow-[0_24px_60px_-18px_rgb(8_33_47/.3)]">
                    {RES.map((r) => <Link key={r.href} href={r.href} className="block rounded-[18px] px-4 py-3 font-medium text-ink no-underline transition-colors hover:bg-surface-2">{r.label}</Link>)}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Link href="/contact" className="btn btn-main ml-4 !min-h-[46px] !px-6">Contact Us</Link>
          </nav>

          <button type="button" className="grid h-12 w-12 place-items-center rounded-full bg-surface-2 lg:hidden" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} onClick={() => setMobile(!mobile)}>
            {mobile ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
          </button>
        </div>

        {!mobile && <Banner />}

        <AnimatePresence>
          {menu === "services" && (
            <motion.div initial={{ opacity: 0, y: reduce ? 0 : -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onPointerEnter={() => open("services")} onPointerLeave={close} className="absolute inset-x-0 top-[76px] hidden bg-bg shadow-[0_30px_50px_-24px_rgb(8_33_47/.3)] lg:block">
              <div className="wrap grid grid-cols-[1fr_300px] items-center gap-12 pb-10 pt-5">
                <ul className="grid grid-cols-2 gap-x-8">
                  {services.map((s, i) => (
                    <li key={s.slug}>
                      <Link href={`/${s.slug}`} onPointerEnter={() => setHot(i)} onFocus={() => setHot(i)}
                        className="block rounded-[28px] px-5 py-4 text-[1.45rem] font-medium tracking-[-0.02em] text-ink no-underline transition-colors hover:bg-surface-2 hover:text-accent">{s.nav}</Link>
                    </li>
                  ))}
                </ul>
                <div className="q-shape relative aspect-square bg-surface-2">
                  {services.map((s, i) => (
                    <Image key={s.slug} src={`/photo/${s.slug}-1.webp`} alt="" fill sizes="300px" className={`object-cover transition-all duration-500 ${i === hot ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobile && (
          <motion.nav aria-label="Mobile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 overflow-y-auto bg-bg px-5 pb-12 pt-24 lg:hidden">
            <Link href="/about" className="block py-3 text-[1.9rem] font-medium tracking-[-0.03em] text-ink no-underline">About</Link>
            <p className="pt-3 text-[1.9rem] font-medium tracking-[-0.03em]">Services</p>
            <ul className="mb-2 pt-1">
              {services.map((s) => <li key={s.slug}><Link href={`/${s.slug}`} className="block py-2.5 text-[1.1rem] text-ink-dim no-underline">{s.nav}</Link></li>)}
            </ul>
            <Link href="/partners" className="block py-3 text-[1.9rem] font-medium tracking-[-0.03em] text-ink no-underline">Partners</Link>
            {RES.map((r) => <Link key={r.href} href={r.href} className="block py-3 text-[1.9rem] font-medium tracking-[-0.03em] text-ink no-underline">{r.label}</Link>)}
            <Link href="/contact" className="btn btn-main mt-6 w-full justify-center">Contact Us</Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
