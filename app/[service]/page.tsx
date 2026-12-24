import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SERVICES, servicePhoto } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Offers } from "@/components/service/Offers";
import { Tabs } from "@/components/service/Tabs";
import { Rings } from "@/components/motion/Rings";
import { Reveal } from "@/components/motion/Reveal";
import { Closing } from "@/components/layout/Closing";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ service: s.slug }));
type P = { params: Promise<{ service: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { service } = await params;
  const s = SERVICES.find((x) => x.slug === service);
  return s ? { ...s.meta, alternates: { canonical: `/${s.slug}` } } : {};
}

export default async function ServicePage({ params }: P) {
  const { service } = await params;
  const k = SERVICES.findIndex((x) => x.slug === service);
  if (k < 0) notFound();
  const s = SERVICES[k];
  const next = SERVICES[(k + 1) % SERVICES.length];
  const visual = [servicePhoto(s.slug, 1), servicePhoto(s.slug, 2), undefined];

  return (
    <main id="main">
      <PageHero title={s.title} photo={servicePhoto(s.slug)}>
        <p className="lead mt-7">{s.homeText}</p>
        <Link href="/contact" className="btn btn-main mt-9">{s.ctaLabel} <ArrowRight size={18} weight="bold" /></Link>
      </PageHero>

      <section className="bg-surface py-20 md:py-28">
        <div className="wrap"><Reveal className="max-w-[1000px] space-y-6">
          {s.intro.map((p) => <p key={p.slice(0, 30)} className="text-[clamp(1.2rem,1.75vw,1.6rem)] leading-[1.5] tracking-[-0.012em]">{p}</p>)}
        </Reveal></div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="t-xl mb-12">{s.offersHeading}</h2>
          {s.groups.length > 1
            ? <Tabs labels={s.groups.map((g) => g.title ?? "")} panels={s.groups.map((g, i) => <Offers key={i} items={g.items} slug={s.slug} photo={visual[i]} />)} />
            : <Offers items={s.groups[0].items} slug={s.slug} />}
        </div>
      </section>

      <section className="bg-surface-2 py-24 md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-[.8fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-[calc(8rem+var(--bar))] lg:self-start">
            <h2 className="t-xl">Benefits</h2>
            <Rings className="mt-10 hidden w-[74%] lg:block" w={18} />
          </div>
          <dl className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
            {s.benefits.map((b, i) => (
              <Reveal key={b.title} delay={(i % 2) * 0.08}><dt className="text-[1.6rem] font-[550] leading-tight tracking-[-0.018em]">{b.title}</dt><dd className="dim mt-3 max-w-[40ch]">{b.text}</dd></Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <Link href={`/${next.slug}`} className="wrap group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 md:gap-8 text-ink no-underline">
          <span className="block">
            <span className="dim block text-[1.1rem]">Next service</span>
            <span className="mt-2 block text-[1.6rem] leading-[1.1] md:text-[clamp(2.2rem,4.4vw,4.1rem)] font-[550] tracking-[-0.012em] transition-colors group-hover:text-accent">{next.title}</span>
          </span>
          <span className="q-shape relative block aspect-square w-[92px] md:w-[230px]"><Image src={servicePhoto(next.slug)} alt="" fill sizes="230px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" /></span>
        </Link>
      </section>
      <Closing line={s.ctaLine} label={s.ctaLabel} />
    </main>
  );
}
