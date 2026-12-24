import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { DocNode } from "@/lib/doc";

const align = (n: DocNode): CSSProperties | undefined => (n.attrs?.textAlign ? { textAlign: n.attrs.textAlign as "center" | "right" } : undefined);

function Inline({ nodes = [] }: { nodes?: DocNode[] }) {
  return nodes.map((n, k) => {
    if (n.type === "hardBreak") return <br key={k} />;
    let out: ReactNode = n.text;
    for (const m of n.marks ?? []) {
      if (m.type === "bold") out = <strong>{out}</strong>;
      else if (m.type === "italic") out = <em>{out}</em>;
      else if (m.type === "underline") out = <u>{out}</u>;
      else if (m.type === "strike") out = <s>{out}</s>;
    }
    const href = n.marks?.find((m) => m.type === "link")?.attrs?.href;
    if (href) {
      const own = href.replace(/^https?:\/\/(www\.)?qudragen\.com(?=\/|$)/, "") || "/";
      out = /^[/#]/.test(own) ? <Link href={own}>{out}</Link> : <a href={href} {...(/^https?:/i.test(href) && { target: "_blank", rel: "noreferrer noopener" })}>{out}</a>;
    }
    return <Fragment key={k}>{out}</Fragment>;
  });
}

function Block({ n }: { n: DocNode }) {
  switch (n.type) {
    case "heading": { const H = `h${n.attrs?.level ?? 3}` as "h2" | "h3" | "h4"; return <H style={align(n)}><Inline nodes={n.content} /></H>; }
    case "bulletList": return <ul><Items nodes={n.content} /></ul>;
    case "orderedList": return <ol><Items nodes={n.content} /></ol>;
    case "blockquote": return <blockquote><PostBody nodes={n.content} /></blockquote>;
    case "horizontalRule": return <hr />;
    case "image": {
      const a = n.attrs!, src = String(a.src);
      return (
        <figure data-size={a.size}>
          <Image src={src} alt={String(a.alt ?? "")} width={Number(a.width)} height={Number(a.height)} sizes="(max-width:800px) 100vw, 720px" unoptimized={src.startsWith("data:")} />
          {a.caption && <figcaption>{a.caption}</figcaption>}
        </figure>
      );
    }
    default: return <p style={align(n)}>{n.content ? <Inline nodes={n.content} /> : <br />}</p>;
  }
}
function Items({ nodes = [] }: { nodes?: DocNode[] }) {
  return nodes.map((li, k) => {
    const [first, ...rest] = li.content ?? [];
    return <li key={k}>{first?.type === "paragraph" ? <Inline nodes={first.content} /> : first && <Block n={first} />}{rest.map((n, i) => <Block key={i} n={n} />)}</li>;
  });
}
export function PostBody({ nodes = [] }: { nodes?: DocNode[] }) { return nodes.map((n, k) => <Block key={k} n={n} />); }
