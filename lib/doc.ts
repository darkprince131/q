/* The article format: the editor's own document tree. Safe for client bundles. */
export type Mark = { type: string; attrs?: { href?: string } };
export type DocNode = { type: string; text?: string; marks?: Mark[]; content?: DocNode[]; attrs?: Record<string, string | number | null | undefined> };
export type Post = {
  slug: string; title: string; date: string; created: string; description: string; author: string; min: number;
  cat: string; tags: string[]; cover: string; cta: string; doc: DocNode;
};
/** Card-sized post without the article body, safe to send to the client. */
export type PostCard = Omit<Post, "doc">;

const BLOCKS = new Set(["paragraph", "heading", "bulletList", "orderedList", "listItem", "blockquote", "horizontalRule", "hardBreak", "image", "text"]);
const MARKS = new Set(["bold", "italic", "underline", "strike", "link"]);
export const EMPTY_DOC: DocNode = { type: "doc", content: [{ type: "paragraph" }] };

export const safeHref = (h: unknown): h is string => typeof h === "string" && h.length < 2000 && /^(https?:\/\/|mailto:|tel:|#|\/(?!\/))/i.test(h);
export const siteImage = (s: unknown): s is string => typeof s === "string" && /^\/blog\/[\w-]+\.(webp|jpg|png)$/.test(s);

/** Keeps only the nodes, marks and attributes the site knows how to show. */
export function cleanDoc(input: unknown, image: (src: unknown) => string | null): DocNode {
  let budget = 20_000;
  const walk = (n: DocNode, depth: number): DocNode[] => {
    if (!n || typeof n !== "object" || typeof n.type !== "string" || !BLOCKS.has(n.type) || depth > 12 || --budget < 0) return [];
    if (n.type === "text") {
      if (typeof n.text !== "string" || !n.text) return [];
      const marks = (Array.isArray(n.marks) ? n.marks : []).flatMap((m): Mark[] =>
        !m || !MARKS.has(m.type) ? [] : m.type === "link" ? (safeHref(m.attrs?.href) ? [{ type: "link", attrs: { href: m.attrs.href } }] : []) : [{ type: m.type }]);
      return [{ type: "text", text: n.text, ...(marks.length && { marks }) }];
    }
    const a = n.attrs ?? {};
    if (n.type === "image") {
      const src = image(a.src);
      if (!src) return [];
      const px = (v: unknown) => Math.min(4000, Math.max(1, Math.round(Number(v)) || 1));
      return [{ type: "image", attrs: { src, width: px(a.width), height: px(a.height), alt: String(a.alt ?? "").slice(0, 300), caption: String(a.caption ?? "").slice(0, 300), size: a.size === "small" ? "small" : "full" } }];
    }
    const attrs: DocNode["attrs"] = {};
    if (n.type === "heading") attrs.level = [2, 3, 4].includes(Number(a.level)) ? Number(a.level) : 3;
    if (a.textAlign === "center" || a.textAlign === "right") attrs.textAlign = a.textAlign;
    const content = (Array.isArray(n.content) ? n.content : []).flatMap((c) => walk(c, depth + 1));
    return [{ type: n.type, ...(Object.keys(attrs).length && { attrs }), ...(content.length && { content }) }];
  };
  const root = input as DocNode;
  const content = (Array.isArray(root?.content) ? root.content : []).flatMap((c) => walk(c, 0));
  const blank = (n?: DocNode) => n?.type === "paragraph" && !n.content;
  while (blank(content[content.length - 1])) content.pop();
  return { type: "doc", content };
}

const INLINE = new Set(["text", "hardBreak"]);
export function plainText(n: DocNode): string {
  if (n.type === "text") return n.text ?? "";
  if (n.type === "hardBreak") return " ";
  return (n.content ?? []).map((c) => plainText(c) + (INLINE.has(c.type) ? "" : " ")).join("");
}
export const readMinutes = (d: DocNode) => Math.max(1, Math.round(plainText(d).split(/\s+/).filter(Boolean).length / 200));
export function summary(d: DocNode) {
  const p = d.content?.find((n) => n.type === "paragraph" && plainText(n).trim());
  const t = p ? plainText(p).replace(/\s+/g, " ").trim() : "";
  return t.length <= 158 ? t : t.slice(0, 155).replace(/\s+\S*$/, "") + "...";
}
export const slugify = (t: string) => t.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " and ").replace(/['\u2019]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 100).replace(/-+$/, "");
