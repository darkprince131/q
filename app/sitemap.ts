import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { SERVICES, SITE } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/about", ...SERVICES.map((s) => `/${s.slug}`), "/partners", "/blog", "/resource-center", "/contact", "/terms-and-conditions"].map((p) => ({ url: SITE.url + p })),
    ...getPosts().map((p) => ({ url: `${SITE.url}/post/${p.slug}`, lastModified: p.date })),
  ];
}
