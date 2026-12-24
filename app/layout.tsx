import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { SiteOnly } from "@/components/layout/SiteOnly";
import { Nav } from "@/components/layout/Nav";
import { BANNER_BOOT } from "@/lib/announcement";
import { Footer } from "@/components/layout/Footer";
import { META, SERVICES, SITE } from "@/lib/content";

/* DM Sans is the typeface of the Qudragen wordmark and whitepapers. */
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "swap", axes: ["opsz"] });

export const metadata: Metadata = { metadataBase: new URL(SITE.url), ...META.home, openGraph: { siteName: "Qudragen Consultancy", type: "website", locale: "en_IN" } };
export const viewport: Viewport = { themeColor: "#f1f6f8" };

const org = {
  "@context": "https://schema.org", "@type": "Organization", name: "Qudragen Consultancy Pvt. Ltd.", url: SITE.url, email: SITE.email, telephone: SITE.tel,
  address: SITE.offices.map((o) => ({ "@type": "PostalAddress", streetAddress: o.lines.join(" "), addressLocality: o.city, addressCountry: "IN" })),
  sameAs: ["https://www.linkedin.com/company/qudragen/", "https://x.com/qudragen", "https://www.youtube.com/@qudragen", "https://www.instagram.com/qudragen"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={dm.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: BANNER_BOOT }} />
        <a href="#main" className="btn btn-main fixed left-4 top-4 z-[70] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <MotionRoot>
        <SiteOnly><Nav services={SERVICES.map(({ slug, nav }) => ({ slug, nav }))} /></SiteOnly>
        {children}
        <SiteOnly><Footer /></SiteOnly>
        </MotionRoot>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </body>
    </html>
  );
}
