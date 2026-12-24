import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { META, PARTNERS, SITE } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Programs } from "@/components/ui/Programs";
import { Reveal } from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FORMS } from "@/lib/forms";

export const metadata: Metadata = { ...META.partners, alternates: { canonical: "/partners" } };

export default function Partners() {
  return (
    <main id="main">
      <PageHero title="Our Partners" photo="/photo/partners.webp" pos="42% 50%">
        <p className="lead mt-7">Our strategic alliances with industry-leading technology partners are fundamental to our mission. These trusted collaborations allow us to leverage cutting-edge technologies and deep expertise, ensuring we deliver best-in-class, integrated solutions that are both robust and reliable for your business.</p>
        <Link href="#join" className="btn btn-main mt-9">Become a Partner <ArrowDown size={18} weight="bold" /></Link>
      </PageHero>

      <section className="bg-surface py-24 md:py-32">
        <div className="wrap">
          <h2 className="t-xl">Our Technology Partners</h2>
          <ul className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNERS.map((p) => {
              const k = Math.sqrt(4700 / (p.w * p.h));
              return (
                <li key={p.slug}><a href={p.url} target="_blank" rel="noreferrer noopener" aria-label={`${p.name}, visit site`}
                  className="group grid h-[132px] place-items-center rounded-[28px] transition-colors duration-300 hover:bg-surface-2">
                  <Image src={`/partners/${p.slug}.webp`} alt="" width={Math.round(p.w * k)} height={Math.round(p.h * k)} className="transition-transform duration-500 ease-out group-hover:scale-110" /></a></li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap"><Reveal className="max-w-[980px]">
          <h2 className="t-xl">Why Partner with QudraGen?</h2>
          <p className="mt-8 text-[clamp(1.2rem,1.7vw,1.5rem)] leading-[1.5]">Partnering with QudraGen means unlocking a new level of growth and market presence. By joining our network, you align with a leader in IT infrastructure, cloud solutions, and cybersecurity, gaining access to our deep technical expertise, certified engineering team, and established enterprise client base.</p>
          <p className="lead mt-6">We are committed to a collaborative model that empowers our partners to expand their service portfolios, deepen their market reach, and co-innovate on integrated solutions that drive exceptional value for our shared clients. Together, we can deliver more comprehensive, secure, and future-ready technology ecosystems.</p>
        </Reveal></div>
      </section>

      <section className="bg-surface-2 py-24 md:py-32">
        <div className="wrap"><h2 className="t-xl mb-12">Our Partner Programs</h2><Programs /></div>
      </section>

      <section id="join" className="section scroll-mt-10">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div><h2 className="t-xl">Join the QudraGen Partner Program</h2>
            <p className="lead mt-6">Ready to expand your capabilities and grow your business? Complete the form below to begin your journey with us. A member of our partnership team will reach out to discuss how we can create a powerful and mutually beneficial collaboration.</p></div>
          <div className="panel bg-surface p-6 sm:p-10 lg:p-12">
            <EnquiryForm id="partner" to={SITE.email} whatsapp={SITE.whatsapp} {...FORMS.partner} />
          </div>
        </div>
      </section>
    </main>
  );
}
