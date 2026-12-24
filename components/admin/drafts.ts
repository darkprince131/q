/* Drafts stay in this browser (IndexedDB, because pictures are too big for
   localStorage) until the post is published. */
import type { DocNode, Post } from "@/lib/doc";

export type Draft = Pick<Post, "title" | "slug" | "description" | "author" | "cat" | "date" | "cover" | "cta"> & { id: string; rev: string; doc: DocNode; saved: number };

let db: Promise<IDBDatabase> | undefined;
const open = () => (db ??= new Promise((ok, no) => {
  const r = indexedDB.open("qg-blog", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("drafts", { keyPath: "id" });
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
}));
async function run<T>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const t = (await open()).transaction("drafts", mode);
  const r = f(t.objectStore("drafts"));
  return new Promise((ok, no) => { t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); });
}
export const allDrafts = () => run<Draft[]>("readonly", (s) => s.getAll());
export const saveDraft = (d: Draft) => run("readwrite", (s) => s.put(d));
export const dropDraft = (id: string) => run("readwrite", (s) => s.delete(id));
