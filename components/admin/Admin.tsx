"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowSquareOut, PencilSimple, Plus, SignOut } from "@phosphor-icons/react";
import { Logo } from "@/components/brand/Mark";
import { EMPTY_DOC, type Post } from "@/lib/doc";
import { CATS, fmtDate } from "@/lib/format";
import { allDrafts, dropDraft, saveDraft, type Draft } from "./drafts";

const Editor = dynamic(() => import("./Editor").then((m) => m.Editor), { ssr: false, loading: () => <p className="wrap py-20 dim">Opening the editor</p> });
export type Saved = { post: Post; rev: string };
export type Mode = "github" | "folder" | "off";

const today = () => new Date(Date.now() + 5.5 * 36e5).toISOString().slice(0, 10);
const fresh = (): Draft => ({ id: crypto.randomUUID(), rev: "", title: "", slug: "", description: "", author: localStorage.getItem("qg-author") ?? "", cat: "", date: today(), cover: "", cta: "", doc: EMPTY_DOC, saved: 0 });
const fromPost = ({ post: p, rev }: Saved): Draft => ({ id: `post:${p.slug}`, rev, title: p.title, slug: p.slug, description: p.description, author: p.author, cat: p.cat, date: p.date, cover: p.cover, cta: p.cta, doc: p.doc, saved: 0 });

function Thumb({ src }: { src: string }) {
  return <div className="panel relative h-[74px] w-[104px] shrink-0 !rounded-[14px] bg-surface-2">{src && <Image src={src} alt="" fill sizes="104px" unoptimized={src.startsWith("data:")} className="object-cover" />}</div>;
}
/* Asks once more in place, so nothing disappears on a single tap. */
function Careful({ label, ask, onYes, busy }: { label: string; ask: string; onYes: () => void; busy?: boolean }) {
  const [sure, setSure] = useState(false);
  if (!sure) return <button type="button" className="adm-text" onClick={() => setSure(true)}>{label}</button>;
  return <span className="flex items-center gap-1"><button type="button" autoFocus className="adm-text !text-[#a3211a]" aria-disabled={busy} onClick={onYes}>{busy ? "Working" : ask}</button><button type="button" className="adm-text" onClick={() => setSure(false)}>Cancel</button></span>;
}

export function Admin({ initial, mode }: { initial: Saved[]; mode: Mode }) {
  const [posts, setPosts] = useState(initial);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [open, setOpen] = useState<Draft | null>(null);
  const [note, setNote] = useState<{ text: string; href?: string; bad?: boolean } | null>(null);
  const [busy, setBusy] = useState("");

  const refresh = () => allDrafts().then((l) => setDrafts(l.sort((a, b) => b.saved - a.saved))).catch(() => setNote({ text: "This browser is blocking storage, so drafts cannot be kept. Private windows often do this.", bad: true }));
  useEffect(() => { refresh(); }, []);

  function show(d: Draft | null) { setOpen(d); setNote(null); scrollTo({ top: 0, behavior: "instant" }); }
  async function published(id: string, s: Saved, isNew: boolean) {
    setPosts((l) => [s, ...l.filter((x) => x.post.slug !== s.post.slug)].sort((a, b) => b.post.date.localeCompare(a.post.date) || b.post.created.localeCompare(a.post.created)));
    await dropDraft(id).catch(() => {});
    show(null); refresh();
    setNote({ text: `${isNew ? "Published" : "Updated"}: ${s.post.title}. ${mode === "github" ? "It shows on the website in a few minutes." : "It is on this computer's copy of the site."}`, href: `/post/${s.post.slug}` });
  }
  async function unpublish(s: Saved) {
    setBusy(s.post.slug); setNote(null);
    try {
      /* Keep the copy first, then take it off the site. */
      const edits = drafts.find((d) => d.id === `post:${s.post.slug}`);
      const kept: Draft = { ...(edits ?? fromPost(s)), id: crypto.randomUUID(), rev: "", saved: Date.now() };
      await saveDraft(kept);
      const r = await fetch("/api/admin/post", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug: s.post.slug, rev: s.rev }) });
      if (!r.ok) { await dropDraft(kept.id); throw new Error((await r.json()).error); }
      if (edits) await dropDraft(edits.id);
      setPosts((l) => l.filter((x) => x !== s));
      setNote({ text: `Taken off the site and kept in Drafts: ${s.post.title}.` });
    } catch (e) { setNote({ text: e instanceof Error ? e.message : "That did not work. Try again.", bad: true }); }
    setBusy(""); refresh();
  }
  async function leave() { await fetch("/api/admin/session", { method: "DELETE" }).catch(() => {}); location.reload(); }

  if (open) return <Editor key={open.id} start={open} taken={posts.map((p) => p.post.slug)} canPublish={mode !== "off"} onBack={() => { show(null); refresh(); }} onPublished={published} />;

  const own = drafts.filter((d) => !d.rev);
  const edited = new Map(drafts.filter((d) => d.rev).map((d) => [d.slug, d]));
  const card = "flex flex-col gap-4 rounded-[28px] bg-surface p-4 sm:flex-row sm:items-center sm:p-5";
  return (
    <div className="mx-auto w-full max-w-[1080px] px-4 pb-24 pt-6 sm:px-8">
      <header className="flex items-center justify-between gap-4"><Link href="/" aria-label="Go to the website" className="no-underline"><Logo id="qg-adm" /></Link>
        <button type="button" className="adm-text" onClick={leave}><SignOut size={18} />Sign out</button></header>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-5">
        <h1 className="t-lg">Blog posts</h1>
        <button type="button" className="btn btn-main" onClick={() => show(fresh())}><Plus size={18} weight="bold" />Create new post</button>
      </div>
      <div role="status" aria-live="polite">
        {note && <p className={`mt-6 rounded-[14px] p-4 font-medium ${note.bad ? "bg-[#fbe9e7] text-[#8c1d17]" : "bg-surface-2"}`}>{note.text} {note.href && <Link href={note.href} target="_blank" className="text-accent">View post</Link>}</p>}
      </div>
      {mode === "off" && <p className="mt-6 rounded-[14px] bg-[#fbe9e7] p-4 text-[#8c1d17]">Publishing is not connected yet. You can write drafts. To publish, the person who runs the website needs to add GITHUB_TOKEN and GITHUB_REPO on the hosting.</p>}

      {own.length > 0 && <section className="mt-12">
        <h2 className="text-[1.3rem]">Drafts</h2>
        <p className="dim mt-1 text-[.95rem]">Only on this device and in this browser until you publish.</p>
        <ul className="mt-4 grid gap-3">{own.map((d) => (
          <li key={d.id} className={card}><Thumb src={d.cover} />
            <div className="min-w-0 flex-1"><h3 className="text-[1.12rem] [overflow-wrap:anywhere]">{d.title || "Untitled post"}</h3><p className="dim mt-1 text-[.95rem]">Saved {new Date(d.saved).toLocaleString("en-IN", { day: "numeric", month: "long", hour: "numeric", minute: "2-digit" })}</p></div>
            <div className="flex flex-wrap items-center gap-1"><Careful label="Delete" ask="Delete for good" onYes={() => dropDraft(d.id).then(refresh)} /><button type="button" className="adm-pill" onClick={() => show(d)}><PencilSimple size={17} />Continue</button></div>
          </li>))}</ul>
      </section>}

      <section className="mt-12">
        <h2 className="text-[1.3rem]">Published</h2>
        <ul className="mt-4 grid gap-3">{posts.map((s) => { const p = s.post, e = edited.get(p.slug); return (
          <li key={p.slug} className={card}><Thumb src={p.cover} />
            <div className="min-w-0 flex-1"><h3 className="text-[1.12rem] [overflow-wrap:anywhere]">{p.title}</h3><p className="dim mt-1 text-[.95rem]">{CATS[p.cat]}, {fmtDate(p.date)}{e && <strong className="font-semibold text-accent"> Has changes you have not published</strong>}</p></div>
            <div className="flex flex-wrap items-center gap-1">
              {e ? <Careful key="discard" label="Discard changes" ask="Discard them" onYes={() => dropDraft(e.id).then(refresh)} /> : <Careful key="unpublish" label="Unpublish" ask="Take off the site" busy={busy === p.slug} onYes={() => { if (!busy) unpublish(s); }} />}
              <Link href={`/post/${p.slug}`} target="_blank" className="adm-text" aria-label={`View ${p.title}`}><ArrowSquareOut size={18} /></Link>
              <button type="button" className="adm-pill" onClick={() => show(e ?? fromPost(s))}><PencilSimple size={17} />Edit</button></div>
          </li>); })}</ul>
      </section>
    </div>
  );
}
