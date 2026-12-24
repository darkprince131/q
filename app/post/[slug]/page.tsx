import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE } from "@/lib/content";
import { CATS } from "@/lib/format";
import { getCards, getPosts } from "@/lib/posts";
import { ArticleView } from "@/components/blog/ArticleView";
import { ReadBar } from "@/components/blog/ReadBar";

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = getPosts().find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.description, alternates: { canonical: `/post/${slug}` }, openGraph: { type: "article", publishedTime: p.date, images: [p.cover] } } : {};
}

export default async function Article({ params }: P) {
  const { slug } = await params;
  const p = getPosts().find((x) => x.slug === slug);
  if (!p) notFound();
  const cards = getCards();
  const more = [...cards.filter((x) => x.slug !== slug && x.cat === p.cat), ...cards.filter((x) => x.slug !== slug && x.cat !== p.cat)].slice(0, 2);
  const ld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, datePublished: p.date, description: p.description, author: { "@type": "Person", name: p.author }, image: SITE.url + p.cover, mainEntityOfPage: `${SITE.url}/post/${slug}` };
  return (
    <main id="main" className="pt-[130px] lg:pt-[156px]">
      <ReadBar />
      <ArticleView post={p} />
      <section className="bg-surface py-24">
        <div className="wrap">
          <h2 className="t-lg mb-10">Recent Posts</h2>
          <div className="grid gap-12 md:grid-cols-2">
            {more.map((m) => (
              <Link key={m.slug} href={`/post/${m.slug}`} className="group grid grid-cols-[120px_1fr] items-center gap-6 text-ink no-underline sm:grid-cols-[180px_1fr]">
                <div className="q-shape relative aspect-square"><Image src={m.cover} alt="" fill sizes="180px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]" /></div>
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
