"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CATS, fmtDate } from "@/lib/format";
import type { PostCard } from "@/lib/content";

export function BlogIndex({ posts }: { posts: PostCard[] }) {
  const [cat, setCat] = useState("all");
  const list = cat === "all" ? posts : posts.filter((p) => p.cat === cat);
  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter posts by category">
        {[["all", "All Posts"], ...Object.entries(CATS)].map(([k, l]) => (
          <button key={k} type="button" aria-pressed={cat === k} onClick={() => setCat(k)} className={`min-h-[46px] cursor-pointer rounded-full px-5 font-medium transition-colors ${cat === k ? "bg-accent text-surface" : "bg-surface-2 text-ink hover:bg-[#d3e2e8]"}`}>{l}</button>
        ))}
      </div>
      <motion.ul layout className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => {
            /* Rhythm of 2 wide then 3 narrow. */
            const w = i % 5 < 2;
            return (
              <motion.li key={p.slug} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className={w ? "lg:col-span-3" : "lg:col-span-2"}>
                <Link href={`/post/${p.slug}`} className="group block text-ink no-underline">
                  <div className="panel relative aspect-[3/2] bg-surface-2"><Image src={`/blog/${p.slug}.webp`} alt="" fill priority={i < 2} sizes={w ? "(max-width:768px) 100vw, 620px" : "(max-width:768px) 100vw, 410px"} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" /></div>
                  <p className="dim mt-5 text-[.96rem]">{CATS[p.cat]}, {fmtDate(p.date)}</p>
                  <h2 className={`mt-2 transition-colors group-hover:text-accent ${w ? "text-[1.75rem]" : "text-[1.35rem]"} !leading-[1.2]`}>{p.title}</h2>
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
