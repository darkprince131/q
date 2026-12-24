import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { PartnerStrip } from "@/components/home/PartnerStrip";
import { VideoStage } from "@/components/home/VideoStage";
import { ServiceDial } from "@/components/home/ServiceDial";
import { Statement } from "@/components/home/Statement";
import { BlogTeaser } from "@/components/home/BlogTeaser";
import { RecognitionLogos } from "@/components/ui/Recognitions";
import { Closing } from "@/components/layout/Closing";
import { META, SERVICES } from "@/lib/content";

export const metadata: Metadata = { ...META.home, alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <PartnerStrip />
      <VideoStage />
      <ServiceDial services={SERVICES.map(({ slug, homeTitle, homeText }) => ({ slug, homeTitle, homeText }))} />
      <section className="section">
        <div className="wrap">
          <h2 className="t-md text-ink-dim">About Us</h2>
          <div className="mt-8 max-w-[1120px]">
            <Statement text="At QudraGen, we are architects of secure and future-ready IT ecosystems. Our team of senior enterprise experts, holding top industry certifications like CCIE, Cloud, and Cybersecurity, is dedicated to delivering end-to-end solutions, from robust IT infrastructure and advanced cloud services to proactive cybersecurity and strategic manpower outsourcing." />
          </div>
          <Link href="/about" className="btn btn-soft mt-12">Learn More</Link>
        </div>
      </section>
      <section className="bg-surface py-24 md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.9fr] lg:items-center lg:gap-20">
          <h2 className="t-xl">Our Recognitions</h2>
          <RecognitionLogos />
        </div>
      </section>
      <BlogTeaser />
      <Closing line="In today's complex digital landscape, simplicity is power." />
    </main>
  );
}
