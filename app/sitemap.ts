import type { MetadataRoute } from "next";
import { POSTS, SERVICES, SITE } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/about", ...SERVICES.map((s) => `/${s.slug}`), "/partners", "/blog", "/resource-center", "/contact", "/terms-and-conditions"].map((p) => ({ url: SITE.url + p })),
    ...POSTS.map((p) => ({ url: `${SITE.url}/post/${p.slug}`, lastModified: p.date })),
  ];
}
