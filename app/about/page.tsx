import type { Metadata } from "next";
import Image from "next/image";
import { Buildings, Certificate, Lightbulb, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { META } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { RecognitionLogos } from "@/components/ui/Recognitions";
import { Statement } from "@/components/home/Statement";
import { Reveal } from "@/components/motion/Reveal";
import { Closing } from "@/components/layout/Closing";

export const metadata: Metadata = { ...META.about, alternates: { canonical: "/about" } };

const AIMS = [
  { Icon: ShieldCheck, t: "Drive secure digital transformation for enterprises across all sectors." },
  { Icon: Buildings, t: "Build future-ready infrastructure that scales with ambition and growth." },
  { Icon: Certificate, t: "Deliver excellence through reliable, compliant, and highly trained human capital." },
  { Icon: Lightbulb, t: "Foster a culture of technical excellence, trust, and agility." },
];

export default function About() {
  return (
    <main id="main">
      <PageHero title="About Us" photo="/photo/it-infrastructure-2.webp">
        <p className="lead mt-7">At QudraGen, we are more than just a service provider. We are architects of digital transformation. We engineer smart, secure, and future-ready IT ecosystems that empower businesses to thrive.</p>
      </PageHero>

      <section className="bg-surface py-20 md:py-28">
        <div className="wrap"><Reveal className="grid gap-8 text-[1.15rem] leading-[1.7] md:grid-cols-2 md:gap-16">
          <p>Backed by a team of highly skilled senior enterprise experts with globally recognized certifications, including CCIE, Cloud, and Cybersecurity, QudraGen delivers end-to-end solutions in IT infrastructure, cloud services, and cybersecurity.</p>
          <p>Our leadership team brings decades of hands-on experience, ensuring every solution we deploy is meticulously tailored, scalable, and secure. With a foundation built on innovation and expertise, we are committed to enhancing enterprise security and enabling people through technology, today and into the future.</p>
        </Reveal></div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="t-md text-ink-dim">Our Mission &amp; Vision</h2>
          <div className="mt-8 max-w-[1120px]"><Statement text="QudraGen was founded with a clear purpose: to bridge the critical gap between technology, security, and skilled human capital. What began as a bold vision has grown into a trusted enterprise partner, delivering comprehensive solutions that drive India’s digital transformation." /></div>
          <p className="lead mt-10">Our mission is to provide seamless IT system integration, robust cloud services, advanced cybersecurity, and reliable manpower solutions, all powered by a team of certified senior enterprise experts. We have successfully delivered mission-critical infrastructure for both government and private sectors, driven by our passion for innovation, resilience, and measurable impact.</p>
        </div>
      </section>

      <section className="wrap">
        <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr_1fr]">
          <div className="panel on-deep flex flex-col justify-between gap-16 bg-accent-deep p-8 text-[#f4fafc] md:p-11 lg:row-span-2">
            <h2 className="t-xl">Our Vision</h2>
            <p className="text-[1.3rem] leading-[1.5]">To become a national leader in IT innovation and manpower enablement, empowering organizations with smart technology, seamless infrastructure, and reliable human resource solutions, all under one roof.</p>
          </div>
          {AIMS.map(({ Icon, t }, i) => (
            <Reveal key={t} delay={(i % 2) * 0.08} className={`panel flex min-h-[270px] flex-col justify-between gap-10 p-8 ${i === 1 || i === 2 ? "bg-surface-2" : "bg-surface"}`}>
              <Icon size={42} weight="light" className="text-accent" /><p className="text-[1.25rem] font-medium leading-[1.4] tracking-[-0.01em]">{t}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div className="q-shape relative aspect-square w-full max-w-[520px]"><Image src="/photo/partners.webp" alt="Two people shaking hands across a desk" fill sizes="(max-width:1024px) 90vw, 520px" className="object-cover" /></div>
          <Reveal>
            <h2 className="t-xl">Leadership Team</h2>
            <p className="lead mt-7">At the heart of QudraGen is a visionary leadership team with over a decade of experience in IT infrastructure, cybersecurity, and enterprise consulting. Our leaders hold prestigious certifications, including CCIE, Azure, and Cloud Security, which reflect their deep technical insight and strategic foresight.</p>
            <p className="lead mt-5">Their hands-on expertise in designing, deploying, and managing mission-critical systems guides our company toward innovation and operational excellence. Their unwavering commitment to technology and people empowerment drives our mission to deliver intelligent, scalable, and secure solutions that make a real-world impact.</p>
          </Reveal>
        </div>
      </section>

      <section className="mb-24 bg-surface py-24 md:mb-32 md:py-32">
        <div className="wrap">
          <h2 className="t-xl">Our Recognitions</h2>
          <p className="lead mt-6">We are proud to be recognized by the Government of India for our contributions to the nation&apos;s digital growth and technological advancement. This prestigious acknowledgment underscores our unwavering dedication to delivering high-quality, impactful solutions and our commitment to fostering innovation within the industry. We are honored to play a pivotal role in shaping India&apos;s digital future.</p>
          <div className="mt-16"><RecognitionLogos /></div>
        </div>
      </section>
      <Closing line="One Partner. Infinite Possibilities." />
    </main>
  );
}
