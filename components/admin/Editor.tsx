"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { EditorContent, useEditor, useEditorState, type Editor as Tiptap } from "@tiptap/react";
import { FloatingMenu } from "@tiptap/react/menus";
import StarterKit from "@tiptap/starter-kit";
import ImageNode from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import { Placeholder } from "@tiptap/extensions";
import { ArrowLeft, ArrowUUpLeft, ArrowUUpRight, Eye, ImageSquare, LinkSimple, ListBullets, ListNumbers, Minus, Quotes, TextAlignCenter, TextAlignLeft, TextAlignRight, TextB, TextHTwo, TextItalic, TextStrikethrough, TextUnderline, Trash, X } from "@phosphor-icons/react";
import { ArticleView } from "@/components/blog/ArticleView";
import { cleanDoc, plainText, readMinutes, safeHref, siteImage, slugify, summary, type DocNode } from "@/lib/doc";
import { CATS } from "@/lib/format";
import type { Saved } from "./Admin";
import { saveDraft, type Draft } from "./drafts";
import { pictures, shrink } from "./image";

const okSrc = (s: unknown): string | null => (siteImage(s) || (typeof s === "string" && /^data:image\/(webp|jpeg|png);base64,/.test(s)) ? (s as string) : null);

/* Pictures carry a caption and a size, and only come from this editor. */
const Picture = ImageNode.extend({
  addAttributes() {
    const data = (n: string, d: string) => ({ default: d, parseHTML: (e: HTMLElement) => e.getAttribute(`data-${n}`) ?? d });
    return { src: { default: null }, alt: { default: "" }, width: { default: 1200 }, height: { default: 800 }, caption: data("caption", ""), size: data("size", "full") };
  },
  parseHTML() { return [{ tag: "img[src]", getAttrs: (e) => (okSrc((e as HTMLElement).getAttribute("src")) ? null : false) }, { tag: "figcaption", ignore: true }]; },
  renderHTML({ node }) {
    const { src, alt, width, height, caption, size } = node.attrs;
    const img = ["img", { src, alt, width, height, "data-caption": caption, "data-size": size }] as const;
    return caption ? ["figure", { "data-size": size }, img, ["figcaption", {}, caption]] : ["figure", { "data-size": size }, img];
  },
});

function toUrl(v: string) {
  const t = v.trim();
  if (!t) return "";
  if (/^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/.test(t)) return `mailto:${t}`;
  const u = /^([a-z][a-z0-9+.-]*:|\/|#)/i.test(t) ? t : `https://${t}`;
  return safeHref(u) ? u : null;
}

function Tool({ label, on, off, act, children }: { label: string; on?: boolean; off?: boolean; act: () => void; children: ReactNode }) {
  return <button type="button" className="adm-tool" aria-label={label} title={label} aria-pressed={on} disabled={off} onMouseDown={(e) => e.preventDefault()} onClick={act}>{children}</button>;
}

function Toolbar({ ed, pickImage }: { ed: Tiptap; pickImage: () => void }) {
  const [link, setLink] = useState<string | null>(null);
  const [linkErr, setLinkErr] = useState(false);
  const s = useEditorState({ editor: ed, selector: ({ editor: e }) => ({
    style: e.isActive("heading", { level: 2 }) ? "2" : e.isActive("heading", { level: 3 }) ? "3" : e.isActive("heading", { level: 4 }) ? "4" : "p",
    bold: e.isActive("bold"), italic: e.isActive("italic"), underline: e.isActive("underline"), strike: e.isActive("strike"), link: e.isActive("link"),
    ul: e.isActive("bulletList"), ol: e.isActive("orderedList"), quote: e.isActive("blockquote"),
    center: e.isActive({ textAlign: "center" }), right: e.isActive({ textAlign: "right" }), undo: e.can().undo(), redo: e.can().redo(),
    href: (e.getAttributes("link").href as string) ?? "", image: e.isActive("image") ? e.getAttributes("image") : null,
  }) });
  const c = () => ed.chain().focus();
  const i = { size: 20 };
  function applyLink() {
    const u = toUrl(link ?? "");
    if (u === null) { setLinkErr(true); return; }
    if (!u) c().extendMarkRange("link").unsetLink().run();
    else if (ed.state.selection.empty && !s.link) c().insertContent({ type: "text", text: link!.trim(), marks: [{ type: "link", attrs: { href: u } }] }).run();
    else c().extendMarkRange("link").setLink({ href: u }).run();
    setLink(null);
  }
  const field = "field !min-h-11 !py-2";
  return (
    <div className="border-t border-line bg-surface">
      <div role="toolbar" aria-label="Formatting" className="adm-tools mx-auto flex max-w-[1400px] items-center gap-0.5 overflow-x-auto px-3 py-1.5 sm:px-6">
        <select aria-label="Text style" className="h-11 shrink-0 cursor-pointer rounded-[14px] bg-surface-2 px-3 font-medium" value={s.style}
          onChange={(e) => (e.target.value === "p" ? c().setParagraph().run() : c().setHeading({ level: Number(e.target.value) as 2 | 3 | 4 }).run())}>
          <option value="p">Paragraph</option><option value="2">Large heading</option><option value="3">Heading</option><option value="4">Small heading</option>
        </select>
        <i />
        <Tool label="Bold" on={s.bold} act={() => c().toggleBold().run()}><TextB {...i} weight="bold" /></Tool>
        <Tool label="Italic" on={s.italic} act={() => c().toggleItalic().run()}><TextItalic {...i} /></Tool>
        <Tool label="Underline" on={s.underline} act={() => c().toggleUnderline().run()}><TextUnderline {...i} /></Tool>
        <Tool label="Strikethrough" on={s.strike} act={() => c().toggleStrike().run()}><TextStrikethrough {...i} /></Tool>
        <Tool label="Link" on={s.link || link !== null} act={() => { setLinkErr(false); setLink(link === null ? s.href : null); }}><LinkSimple {...i} /></Tool>
        <i />
        <Tool label="Bulleted list" on={s.ul} act={() => c().toggleBulletList().run()}><ListBullets {...i} /></Tool>
        <Tool label="Numbered list" on={s.ol} act={() => c().toggleOrderedList().run()}><ListNumbers {...i} /></Tool>
        <Tool label="Quote" on={s.quote} act={() => c().toggleBlockquote().run()}><Quotes {...i} /></Tool>
        <i />
        <Tool label="Align left" on={!s.center && !s.right} act={() => c().unsetTextAlign().run()}><TextAlignLeft {...i} /></Tool>
        <Tool label="Align centre" on={s.center} act={() => c().setTextAlign("center").run()}><TextAlignCenter {...i} /></Tool>
        <Tool label="Align right" on={s.right} act={() => c().setTextAlign("right").run()}><TextAlignRight {...i} /></Tool>
        <i />
        <Tool label="Add image" act={pickImage}><ImageSquare {...i} /><span className="pr-1 text-[.95rem] font-medium">Image</span></Tool>
        <Tool label="Divider line" act={() => c().setHorizontalRule().run()}><Minus {...i} /></Tool>
        <i />
        <Tool label="Undo" off={!s.undo} act={() => c().undo().run()}><ArrowUUpLeft {...i} /></Tool>
        <Tool label="Redo" off={!s.redo} act={() => c().redo().run()}><ArrowUUpRight {...i} /></Tool>
      </div>
      {link !== null && (
        <form className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-2 px-3 pb-3 sm:px-6" onSubmit={(e) => { e.preventDefault(); applyLink(); }}>
          <label htmlFor="adm-link" className="sr-only">Web address</label>
          <input id="adm-link" autoFocus className={`${field} min-w-0 flex-1 sm:max-w-[420px]`} value={link} placeholder="Paste a web address" aria-invalid={linkErr} onChange={(e) => { setLink(e.target.value); setLinkErr(false); }} onKeyDown={(e) => { if (e.key === "Escape") setLink(null); }} />
          <button className="adm-pill">Apply</button>
          {s.link && <button type="button" className="adm-text" onClick={() => { c().extendMarkRange("link").unsetLink().run(); setLink(null); }}>Remove link</button>}
          {linkErr && <span role="alert" className="text-[.95rem] text-[#a3211a]">That does not look like a web address.</span>}
        </form>
      )}
      {s.image && link === null && (
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-2 px-3 pb-3 sm:px-6" role="group" aria-label="Selected image">
          <input aria-label="Caption" className={`${field} min-w-0 flex-1 basis-[180px]`} placeholder="Caption (optional)" maxLength={300} value={s.image.caption} onChange={(e) => ed.commands.updateAttributes("image", { caption: e.target.value })} />
          <input aria-label="Describe the image for people who cannot see it" className={`${field} min-w-0 flex-1 basis-[180px]`} placeholder="Describe the image" maxLength={300} value={s.image.alt} onChange={(e) => ed.commands.updateAttributes("image", { alt: e.target.value })} />
          <button type="button" className="adm-pill" onClick={() => ed.commands.updateAttributes("image", { size: s.image!.size === "small" ? "full" : "small" })}>{s.image.size === "small" ? "Make wide" : "Make small"}</button>
          <button type="button" className="adm-text" onClick={() => c().deleteSelection().run()}><Trash size={18} />Remove</button>
        </div>
      )}
    </div>
  );
}

export function Editor({ start, taken, canPublish, onBack, onPublished }: { start: Draft; taken: string[]; canPublish: boolean; onBack: () => void; onPublished: (id: string, s: Saved, isNew: boolean) => Promise<void> }) {
  const [d, setD] = useState(start);
  const [state, setState] = useState<"clean" | "dirty" | "saved" | "error">("clean");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState<"" | "image" | "publish">("");
  const [preview, setPreview] = useState<DocNode | null>(null);
  const latest = useRef(start);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const bodyPick = useRef<HTMLInputElement>(null);
  const closed = useRef(false);
  const dirty = useRef(false);
  const title = useRef<HTMLTextAreaElement>(null);
  const ed = useRef<Tiptap | null>(null);
  const isNew = !start.rev;

  const flush = useCallback(async () => {
    clearTimeout(timer.current);
    if (closed.current) return;
    const next = { ...latest.current, ...(ed.current && { doc: ed.current.getJSON() as DocNode }), saved: Date.now() };
    latest.current = next;
    dirty.current = false;
    try { await saveDraft(next); setState("saved"); } catch { setState("error"); }
  }, []);
  const touch = useCallback(() => { dirty.current = true; setState("dirty"); clearTimeout(timer.current); timer.current = setTimeout(flush, 700); }, [flush]);
  const set = (p: Partial<Draft>) => { latest.current = { ...latest.current, ...p }; setD(latest.current); setErr(""); touch(); };

  const addImages = useCallback(async (files: File[], at?: number) => {
    const e = ed.current;
    if (!e || !files.length) return;
    setBusy("image"); setErr("");
    try {
      const pics = [];
      for (const f of files) pics.push({ type: "image", attrs: { ...(await shrink(f)), alt: "", caption: "", size: "full" } });
      if (at === undefined) e.chain().focus().insertContent(pics).run(); else e.chain().focus().insertContentAt(at, pics).run();
    } catch (x) { setErr((x as Error).message); }
    setBusy("");
  }, []);

  const editor = useEditor({
    immediatelyRender: false,
    content: start.doc,
    extensions: [
      StarterKit.configure({ code: false, codeBlock: false, heading: { levels: [2, 3, 4] }, link: { openOnClick: false, autolink: true, defaultProtocol: "https", isAllowedUri: (u) => safeHref(u) || !/^[a-z][a-z0-9+.-]*:/i.test(u) } }),
      Picture, TextAlign.configure({ types: ["heading", "paragraph"], alignments: ["left", "center", "right"] }),
      Placeholder.configure({ placeholder: "Start writing here" }),
    ],
    editorProps: {
      attributes: { class: "prose-q adm-body", role: "textbox", "aria-multiline": "true", "aria-label": "Post text" },
      handlePaste: (_v, e) => { const f = pictures(e.clipboardData?.files); if (!f.length || e.clipboardData?.getData("text/plain")) return false; addImages(f); return true; },
      handleDrop: (v, e, _s, moved) => { const f = pictures(e.dataTransfer?.files); if (moved || !f.length) return false; e.preventDefault(); addImages(f, v.posAtCoords({ left: e.clientX, top: e.clientY })?.pos); return true; },
    },
    onUpdate: () => { setErr(""); touch(); },
  });
  useEffect(() => { ed.current = editor; }, [editor]);
  /* Save what is left when the tab is hidden or closed. */
  useEffect(() => {
    const hide = () => { if (document.visibilityState === "hidden" && dirty.current) flush(); };
    document.addEventListener("visibilitychange", hide);
    return () => { document.removeEventListener("visibilitychange", hide); clearTimeout(timer.current); };
  }, [flush]);

  /* The title box grows with its text. */
  useEffect(() => {
    const t = title.current;
    if (!t) return;
    const fit = () => { t.style.height = "auto"; t.style.height = `${t.scrollHeight}px`; };
    fit();
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, [d.title]);

  async function cover(e: ChangeEvent<HTMLInputElement>) {
    const f = pictures(e.target.files)[0]; e.target.value = "";
    if (!f) return;
    setBusy("image");
    try { set({ cover: (await shrink(f)).src }); } catch (x) { setErr((x as Error).message); }
    setBusy("");
  }
  async function back() { if (dirty.current) await flush(); onBack(); }

  const slug = isNew ? slugify(d.slug || d.title) : d.slug;
  function missing(doc: DocNode) {
    if (!d.title.trim()) return "Add a title.";
    if (!plainText(doc).trim()) return "Write something in the post.";
    if (!d.cover) return "Add a cover image.";
    if (!d.cat) return "Choose a category.";
    if (!d.author.trim()) return "Add the writer's name.";
    if (!slug) return "The web address needs letters or numbers.";
    if (isNew && taken.includes(slug)) return "Another post already uses this web address. Change it in the settings.";
    return "";
  }
  async function publish() {
    if (busy || !editor) return;
    const doc = editor.getJSON() as DocNode;
    const m = missing(doc);
    if (m) { setErr(m); return; }
    setBusy("publish"); setErr("");
    await flush();
    try {
      const r = await fetch("/api/admin/post", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, slug, doc }) });
      const j = await r.json().catch(() => ({ error: "The new images are too big together. Remove one or publish in two goes." }));
      if (!r.ok) throw new Error(j.error);
      localStorage.setItem("qg-author", d.author.trim());
      closed.current = true; clearTimeout(timer.current);
      await onPublished(d.id, j as Saved, isNew);
    } catch (x) { setErr(x instanceof TypeError ? "No connection. Your draft is safe. Try again when you are online." : (x as Error).message); setBusy(""); }
  }

  const status = busy === "image" ? "Adding image" : state === "dirty" ? "Saving" : state === "saved" ? "Draft saved on this device" : state === "error" ? "Could not save the draft" : isNew ? "New post" : "Published";
  const label = "mb-2 block font-medium";
  const auto = editor ? summary(cleanDoc(editor.getJSON(), okSrc)) : "";
  return (
    <div className="pb-28">
      <div className="sticky top-0 z-50 bg-surface shadow-[0_1px_0_#c8d8df]">
        <div className="mx-auto flex min-h-[68px] max-w-[1400px] items-center gap-2 px-3 sm:gap-3 sm:px-6">
          <button type="button" className="adm-text !px-2" onClick={back}><ArrowLeft size={20} /><span className="hidden sm:inline">All posts</span><span className="sr-only sm:hidden">All posts</span></button>
          <p role="status" className={`min-w-0 flex-1 truncate text-[.95rem] ${state === "error" ? "text-[#a3211a]" : "dim"}`}>{status}</p>
          <button type="button" className="adm-pill" aria-label="Preview" disabled={!editor} onClick={() => setPreview(cleanDoc(editor!.getJSON(), okSrc))}><Eye size={19} /><span className="hidden sm:inline">Preview</span></button>
          <button type="button" className="btn btn-main !min-h-[46px] !px-6 aria-disabled:opacity-60" aria-disabled={!!busy || !canPublish} onClick={() => canPublish && publish()}>{busy === "publish" ? "Publishing" : isNew ? "Publish" : "Update"}</button>
        </div>
        {editor && <Toolbar ed={editor} pickImage={() => bodyPick.current?.click()} />}
        {err && <p role="alert" className="bg-[#fbe9e7] px-4 py-3 text-center font-medium text-[#8c1d17]">{err}</p>}
      </div>
      <input ref={bodyPick} type="file" accept="image/*" multiple hidden aria-label="Add images to the post" onChange={(e) => { const f = pictures(e.target.files); e.target.value = ""; addImages(f); }} />

      <div className="mx-auto grid max-w-[1400px] gap-6 px-3 pt-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_350px]">
        <div className="panel !overflow-visible bg-surface px-5 py-8 sm:px-12 sm:py-14">
          <div className="mx-auto max-w-[720px]">
            <textarea ref={title} aria-label="Title" rows={1} maxLength={200} placeholder="Add a title" value={d.title} onChange={(e) => set({ title: e.target.value.replace(/\n/g, " ") })} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); editor?.commands.focus("start"); } }}
              className="t-xl block w-full resize-none overflow-hidden bg-transparent pb-1 font-[550] leading-[1.1] outline-none placeholder:text-[#6b8390]" />
            <div className="relative mt-8">
              {editor && <FloatingMenu editor={editor} options={{ placement: "bottom-start", offset: 8 }} className="hidden gap-1 rounded-full bg-surface p-1.5 shadow-[0_12px_40px_-12px_rgb(8_33_47/.4)] sm:flex">
                <Tool label="Add image here" act={() => bodyPick.current?.click()}><ImageSquare size={20} /></Tool>
                <Tool label="Heading here" act={() => editor.chain().focus().setHeading({ level: 3 }).run()}><TextHTwo size={20} /></Tool>
                <Tool label="List here" act={() => editor.chain().focus().toggleBulletList().run()}><ListBullets size={20} /></Tool>
                <Tool label="Divider here" act={() => editor.chain().focus().setHorizontalRule().run()}><Minus size={20} /></Tool>
              </FloatingMenu>}
              <EditorContent editor={editor} />
            </div>
          </div>
        </div>

        <aside aria-label="Post settings" className="panel self-start bg-surface p-6 lg:sticky lg:top-[142px] lg:max-h-[calc(100dvh-160px)] lg:overflow-y-auto">
          <h2 className="text-[1.3rem]">Post settings</h2>
          <div className="mt-5 grid gap-5">
            <div><span className={label}>Cover image</span>
              <label className="group relative block aspect-[3/2] cursor-pointer overflow-hidden rounded-[14px] bg-surface-2 focus-within:outline-3 focus-within:outline-accent">
                <input type="file" accept="image/*" className="sr-only" aria-label="Cover image" onChange={cover} />
                {d.cover ? <Image src={d.cover} alt="" fill sizes="310px" unoptimized={d.cover.startsWith("data:")} className="object-cover" /> : <span className="absolute inset-0 grid place-content-center justify-items-center gap-2 font-medium"><ImageSquare size={30} />Choose a photo</span>}
              </label>
              {d.cover && <p className="dim mt-1.5 text-[.95rem]">Click the photo to change it.</p>}
            </div>
            <div><label className={label} htmlFor="a-cat">Category</label><select id="a-cat" className="field" value={d.cat} onChange={(e) => set({ cat: e.target.value })}><option value="" disabled>Choose a category</option>{Object.entries(CATS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
            <div><label className={label} htmlFor="a-author">Writer</label><input id="a-author" className="field" maxLength={80} value={d.author} onChange={(e) => set({ author: e.target.value })} /></div>
            <div><label className={label} htmlFor="a-date">Date</label><input id="a-date" type="date" className="field" value={d.date} onChange={(e) => set({ date: e.target.value })} /></div>
            <div><label className={label} htmlFor="a-desc">Short summary <span className="dim font-normal">(optional)</span></label><textarea id="a-desc" rows={4} className="field" maxLength={300} placeholder={auto} value={d.description} onChange={(e) => set({ description: e.target.value })} /><p className="dim mt-1.5 text-[.95rem]">Shown in Google results. Left empty, the first lines are used.</p></div>
            <div><label className={label} htmlFor="a-cta">Button at the end <span className="dim font-normal">(optional)</span></label><input id="a-cta" className="field" maxLength={60} placeholder="Contact Us" value={d.cta} onChange={(e) => set({ cta: e.target.value })} /></div>
            <div><label className={label} htmlFor="a-slug">Web address</label><input id="a-slug" className="field" maxLength={100} disabled={!isNew} placeholder={slugify(d.title)} value={d.slug} onChange={(e) => set({ slug: e.target.value })} /><p className="dim mt-1.5 text-[.95rem] [overflow-wrap:anywhere]">{isNew ? `qudragen.com/post/${slug || "..."}` : "Fixed after publishing, so shared links keep working."}</p></div>
          </div>
        </aside>
      </div>

      {preview && <Preview onClose={() => setPreview(null)}><ArticleView post={{ ...d, title: d.title || "Untitled post", author: d.author || "Writer", cat: d.cat || "it-infra", date: d.date || "2026-01-01", cta: d.cta || "Contact Us", min: readMinutes(preview), doc: preview }} /></Preview>}
    </div>
  );
}

function Preview({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = ""; }; }, []);
  return (
    <dialog ref={ref} aria-label="Preview" onClose={onClose} className="m-0 h-[100dvh] max-h-none w-full max-w-none overflow-y-auto bg-bg text-ink">
      <div className="sticky top-0 z-10 flex min-h-[60px] items-center justify-between bg-accent px-4 text-surface sm:px-8"><strong className="font-semibold">Preview</strong><button type="button" autoFocus onClick={() => ref.current?.close()} className="flex h-11 cursor-pointer items-center gap-2 rounded-full px-4 font-medium hover:bg-accent-deep"><X size={18} weight="bold" />Close</button></div>
      {/* Links in a preview would lose the page, so they stay still. */}
      <div className="pt-12" onClickCapture={(e) => { if ((e.target as Element).closest("a")) { e.preventDefault(); e.stopPropagation(); } }}>{children}</div>
    </dialog>
  );
}
