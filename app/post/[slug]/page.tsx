import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { CATS, fmtDate, POSTS, POST_CARDS, SITE, type Block, type Run } from "@/lib/content";
import { ReadBar } from "@/components/blog/ReadBar";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.description, alternates: { canonical: `/post/${slug}` }, openGraph: { type: "article", publishedTime: p.date, images: [`/blog/${slug}.webp`] } } : {};
}

function Text({ runs }: { runs: Run[] }) {
  return runs.map(([t, b, i, h], k) => {
    let n: React.ReactNode = t;
    if (i) n = <em>{n}</em>;
    if (b) n = <strong>{n}</strong>;
    if (h) {
      const own = h.replace(/^https?:\/\/(www\.)?qudragen\.com/, "");
      n = own !== h ? <Link href={own || "/"}>{n}</Link> : <a href={h} target="_blank" rel="noreferrer noopener">{n}</a>;
    }
    return <span key={k}>{n}</span>;
  });
}
function Render({ b }: { b: Block }) {
  if (b.t === "ul" || b.t === "ol") { const L = b.t; return <L>{b.items!.map((r, i) => <li key={i}><Text runs={r} /></li>)}</L>; }
  const T = (["h2", "h3", "h4", "blockquote"].includes(b.t) ? b.t : "p") as "p";
  return <T><Text runs={b.r!} /></T>;
}

export default async function Article({ params }: P) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const more = [...POST_CARDS.filter((x) => x.slug !== slug && x.cat === p.cat), ...POST_CARDS.filter((x) => x.slug !== slug && x.cat !== p.cat)].slice(0, 2);
  const ld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, datePublished: p.date, description: p.description, author: { "@type": "Person", name: p.author }, image: `${SITE.url}/blog/${slug}.webp`, mainEntityOfPage: `${SITE.url}/post/${slug}` };
  return (
    <main id="main" className="pt-[130px] lg:pt-[156px]">
      <ReadBar />
      <article>
        <header className="wrap">
          <h1 className="t-xl max-w-[24ch]">{p.title}</h1>
          <p className="dim mt-6">{p.author}, {fmtDate(p.date)}. {p.min} min read in <Link href="/blog" className="text-accent">{CATS[p.cat]}</Link>.</p>
          <div className="panel relative mt-10 aspect-[16/9] md:aspect-[21/9]"><Image src={`/blog/${slug}.webp`} alt="" fill priority sizes="(max-width:1400px) 100vw, 1280px" className="object-cover" /></div>
        </header>
        <div className="prose-q mx-auto max-w-[760px] px-5 pb-10 pt-14">{p.blocks.map((b, i) => <Render key={i} b={b} />)}</div>
        <div className="mx-auto max-w-[760px] px-5 pb-24"><Link href="/contact" className="btn btn-main">{p.cta} <ArrowRight size={18} weight="bold" /></Link></div>
      </article>
      <section className="bg-surface py-24">
        <div className="wrap">
          <h2 className="t-lg mb-10">Recent Posts</h2>
          <div className="grid gap-12 md:grid-cols-2">
            {more.map((m) => (
              <Link key={m.slug} href={`/post/${m.slug}`} className="group grid grid-cols-[120px_1fr] items-center gap-6 text-ink no-underline sm:grid-cols-[180px_1fr]">
                <div className="q-shape relative aspect-square"><Image src={`/blog/${m.slug}.webp`} alt="" fill sizes="180px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]" /></div>
                <div><p className="dim text-[.95rem]">{CATS[m.cat]}</p><h3 className="mt-2 text-[1.3rem] transition-colors group-hover:text-accent">{m.title}</h3></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </main>
  );
}
