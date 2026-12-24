import Image from "next/image";
import Link from "next/link";
import { CATS, fmtDate, POST_CARDS } from "@/lib/content";
import { Reveal } from "@/components/motion/Reveal";

export function BlogTeaser() {
  const [a, b, c, d] = POST_CARDS;
  return (
    <section className="section">
      <div className="wrap">
        <div className="flex items-baseline justify-between gap-6"><h2 className="t-xl">Blog</h2><Link href="/blog" className="tlink">All Posts</Link></div>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <Reveal>
            <Link href={`/post/${a.slug}`} className="group block text-ink no-underline">
              <div className="panel relative aspect-[3/2]"><Image src={`/blog/${a.slug}.webp`} alt="" fill sizes="(max-width:1024px) 100vw, 58vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" /></div>
              <p className="dim mt-6 text-[.98rem]">{CATS[a.cat]}, {fmtDate(a.date)}</p>
              <h3 className="t-lg mt-2 max-w-[24ch] transition-colors group-hover:text-accent">{a.title}</h3>
            </Link>
          </Reveal>
          <div className="flex flex-col justify-between gap-10">
            {[b, c, d].map((p, i) => (
              <Reveal key={p.slug} delay={0.1 + i * 0.1}>
                <Link href={`/post/${p.slug}`} className="group grid grid-cols-[132px_1fr] items-center gap-6 text-ink no-underline sm:grid-cols-[190px_1fr]">
                  <div className="q-shape relative aspect-square"><Image src={`/blog/${p.slug}.webp`} alt="" fill sizes="190px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]" /></div>
                  <div><p className="dim text-[.95rem]">{CATS[p.cat]}</p><h3 className="mt-2 text-[1.22rem] transition-colors group-hover:text-accent">{p.title}</h3></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
