import servicesJson from "./services.json";
import partnersJson from "./partners.json";
import metaJson from "./meta.json";

/* All copy below comes from www.qudragen.com. JSON files are generated
   from the live pages; edit them there, not in components. Blog
   posts are separate: see lib/posts.ts and the editor at /admin. */

export type Item = { title: string; text: string };
export type Service = {
  slug: string; nav: string; title: string; homeTitle: string; homeText: string; intro: string[];
  offersHeading: string; groups: { title: string | null; items: Item[] }[]; benefits: Item[];
  ctaLine: string; ctaLabel: string; meta: { title: string; description: string };
};

export const SERVICES = servicesJson as Service[];
export const PARTNERS = partnersJson;
export const META = metaJson;

export const servicePhoto = (slug: string, n: 1 | 2 = 1) => `/photo/${slug}-${n}.webp`;

export const SITE = {
  url: "https://www.qudragen.com",
  email: "info@qudragen.com",
  phone: "+91 9777 399 899",
  tel: "+919777399899",
  whatsapp: "https://api.whatsapp.com/send?phone=919777399899",
  offices: [
    { city: "Bhubaneswar", lines: ["Ground Floor, N3/230, IRC Village,", "Nayapalli, Bhubaneswar, Odisha 751015"] },
    { city: "Hyderabad", lines: ["Madhavaram Nagar Colony,", "Kukatpally, Hyderabad 500072"] },
  ],
};

export const RECOGNITIONS = [
  { src: "/recognition/dpiit.webp", alt: "Department for Promotion of Industry and Internal Trade", w: 560, h: 172 },
  { src: "/recognition/startup-india.webp", alt: "Startup India", w: 560, h: 124 },
  { src: "/recognition/startup-odisha.webp", alt: "Startup Odisha", w: 271, h: 90 },
  { src: "/recognition/msme.webp", alt: "Ministry of MSME, Government of India", w: 560, h: 244 },
  { src: "/recognition/iso-9001.webp", alt: "ISO 9001:2015", w: 306, h: 280 },
  { src: "/recognition/stpi.webp", alt: "Software Technology Parks of India", w: 255, h: 141 },
];
