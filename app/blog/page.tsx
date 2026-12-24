import type { Metadata } from "next";
import { POST_CARDS } from "@/lib/content";
import { BlogIndex } from "@/components/blog/BlogIndex";

export const metadata: Metadata = { title: "Blog | Qudragen", description: "Articles from Qudragen on IT infrastructure, cloud solutions, networks, smart campus and cybersecurity.", alternates: { canonical: "/blog" } };
export default function Blog() {
  return (
    <main id="main" className="wrap pb-32 pt-[130px] lg:pt-[156px]">
      <h1 className="t-page"><span className="line"><span>Blog</span></span></h1>
      <BlogIndex posts={POST_CARDS} />
    </main>
  );
}
