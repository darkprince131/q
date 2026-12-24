import type { Metadata } from "next";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms and Conditions | Qudragen",
  description: "The terms that apply when you use the Qudragen Consultancy website and send us an enquiry.",
  alternates: { canonical: "/terms-and-conditions" },
};

const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
const SECTIONS: { id: string; title: string; body: React.ReactNode }[] = [
  { id: "about", title: "About these terms", body: <>
    <p>This website is run by Qudragen Consultancy Pvt. Ltd. (&ldquo;Qudragen&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), {SITE.offices[0].lines.join(" ")}, India.</p>
    <p>These terms apply when you browse the website or send us a form through it. If you do not agree with them, please do not use the website.</p></> },
  { id: "services", title: "Our services", body: <>
    <p>The website describes our IT infrastructure, cloud, software, cybersecurity, support and manpower services in general terms. It is information, not an offer or a quotation.</p>
    <p>Any work we do for you is covered by a separate written proposal, order or agreement. If that document and these terms disagree, that document applies.</p></> },
  { id: "use", title: "Using the website", body: <>
    <p>You agree not to:</p>
    <ul><li>break the law or infringe anyone&rsquo;s rights through the website;</li><li>try to gain access to our systems without permission, or disrupt them;</li><li>upload harmful code, or send spam or automated submissions through our forms;</li><li>give false details or pretend to be someone else.</li></ul></> },
  { id: "information", title: "Your information", body: <>
    <p>When you send a form, we receive the details you enter: your name, contact details, company and message, depending on the form. We use them to reply to you, to discuss the service or partnership you asked about, and to keep a record of the enquiry.</p>
    <p>Forms reach us by email, so our email and hosting providers process the details on our behalf. We do not sell your information.</p>
    <p>If you agree to receive updates by email or WhatsApp, you can stop them at any time by writing to {mail}. You can use the same address to ask what information we hold about you, or to have it corrected or deleted.</p>
    <p>If you close the announcement bar, your browser remembers that choice on your own device. We do not receive it.</p></> },
  { id: "content", title: "Content and trademarks", body: <>
    <p>The text, graphics, whitepapers and Qudragen logo on this website belong to us or are used with permission. You may read, download and share them for your own reference. Please ask us before republishing or selling them.</p>
    <p>Partner and technology names and logos belong to their owners.</p></> },
  { id: "links", title: "Links to other websites", body: <p>We link to partner websites, LinkedIn, WhatsApp and other services we do not control. Their own terms and privacy policies apply there, and we are not responsible for their content.</p> },
  { id: "accuracy", title: "Accuracy and liability", body: <>
    <p>We try to keep the website correct and available, but we do not promise that it is always complete, up to date or free of interruption. Articles and whitepapers are general information, not advice for your specific situation.</p>
    <p>As far as the law allows, we are not liable for losses that come from relying on the website or being unable to use it. Nothing in these terms limits liability that cannot be limited by law.</p></> },
  { id: "changes", title: "Changes to these terms", body: <p>We may update these terms. The date at the top of this page shows when they last changed, and the version published here is the one that applies.</p> },
  { id: "law", title: "Governing law", body: <p>These terms are governed by the laws of India. The courts at Bhubaneswar, Odisha have jurisdiction over any dispute about them.</p> },
  { id: "contact", title: "Contact", body: <p>Questions about these terms? Write to {mail} or call <a href={`tel:${SITE.tel}`}>{SITE.phone}</a>.</p> },
];

export default function Terms() {
  return (
    <main id="main" className="wrap pb-28 pt-[130px] lg:pt-[156px]">
      <h1 className="t-page">Terms and Conditions</h1>
      <p className="lead mt-6">Last updated <time dateTime="2026-12-24">24 December 2026</time></p>
      <div className="mt-14 grid gap-12 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-20">
        <nav aria-label="On this page" className="panel hidden self-start bg-surface-2 p-6 lg:sticky lg:block lg:top-[calc(6.5rem+var(--bar))]">
          <ul>{SECTIONS.map((s) => <li key={s.id}><a href={`#${s.id}`} className="block py-2 font-medium text-ink no-underline transition-colors hover:text-accent">{s.title}</a></li>)}</ul>
        </nav>
        <div className="prose-q max-w-[720px] [&>section:first-child>h2]:mt-0">
          {SECTIONS.map((s) => <section key={s.id} aria-labelledby={s.id}><h2 id={s.id}>{s.title}</h2><div className="mt-4 [&>*+*]:mt-4">{s.body}</div></section>)}
        </div>
      </div>
    </main>
  );
}
