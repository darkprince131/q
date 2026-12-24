import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { Post } from "@/lib/doc";
import { CATS, fmtDate } from "@/lib/format";
import { PostBody } from "./PostBody";

/* One article. The live page and the editor's preview both use this. */
export function ArticleView({ post: p }: { post: Pick<Post, "title" | "author" | "date" | "min" | "cat" | "cover" | "cta" | "doc"> }) {
  return (
    <article>
      <header className="wrap">
        <h1 className="t-xl max-w-[24ch] [overflow-wrap:anywhere]">{p.title}</h1>
        <p className="dim mt-6">{p.author}, {fmtDate(p.date)}. {p.min} min read in <Link href="/blog" className="text-accent">{CATS[p.cat]}</Link>.</p>
        {p.cover && <div className="panel relative mt-10 aspect-[16/9] md:aspect-[21/9]"><Image src={p.cover} alt="" fill priority sizes="(max-width:1400px) 100vw, 1280px" className="object-cover" unoptimized={p.cover.startsWith("data:")} /></div>}
      </header>
      <div className="prose-q mx-auto max-w-[760px] px-5 pb-10 pt-14"><PostBody nodes={p.doc.content} /></div>
      <div className="mx-auto max-w-[760px] px-5 pb-24"><Link href="/contact" className="btn btn-main">{p.cta} <ArrowRight size={18} weight="bold" /></Link></div>
    </article>
  );
}
