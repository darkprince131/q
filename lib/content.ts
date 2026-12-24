import servicesJson from "./services.json";
import partnersJson from "./partners.json";
import postsJson from "./posts.json";
import metaJson from "./meta.json";

/* All copy below comes from www.qudragen.com. JSON files are generated
   from the live pages; edit them there, not in components. */

export type Item = { title: string; text: string };
export type Service = {
  slug: string; nav: string; title: string; homeTitle: string; homeText: string; intro: string[];
  offersHeading: string; groups: { title: string | null; items: Item[] }[]; benefits: Item[];
  ctaLine: string; ctaLabel: string; meta: { title: string; description: string };
};
export type Run = [string, boolean, boolean, string | null];
export type Block = { t: string; r?: Run[]; items?: Run[][] };
export type Post = {
  slug: string; title: string; date: string; description: string; author: string; min: number;
  cat: string; tags: string[]; blocks: Block[]; w: number; h: number; cta: string;
};

export const SERVICES = servicesJson as Service[];
export const PARTNERS = partnersJson;
export const POSTS = postsJson as unknown as Post[];
export const META = metaJson;

/** Card-sized post without the article body, safe to send to the client. */
export type PostCard = Omit<Post, "blocks">;
export const POST_CARDS: PostCard[] = POSTS.map(({ blocks: _b, ...p }) => p);

export { CATS, fmtDate } from "./format";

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
