import "server-only";
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Post } from "@/lib/doc";
import { newestFirst, POSTS_DIR } from "@/lib/posts";

/* Where the editor saves. Live site: one commit to GitHub, after which the
   host rebuilds. `npm run dev`: straight to this folder. */
export type Saved = { post: Post; rev: string };
export type Change = { add: { path: string; data: Buffer }[]; remove: string[]; message: string };
export class StoreError extends Error {}

export const revOf = (text: string) => createHash("sha256").update(text.replace(/\r\n/g, "\n")).digest("hex").slice(0, 16);
export const postPath = (slug: string) => `${POSTS_DIR}/${slug}.json`;
const parse = (text: string): Saved => ({ post: JSON.parse(text), rev: revOf(text) });
const sort = (l: Saved[]) => l.sort((a, b) => newestFirst(a.post, b.post));

export function storeMode(): "github" | "folder" | "off" {
  if (process.env.GITHUB_TOKEN && /^[\w.-]+\/[\w.-]+$/.test(process.env.GITHUB_REPO ?? "")) return "github";
  return process.env.NODE_ENV === "development" ? "folder" : "off";
}

const branch = () => process.env.GITHUB_BRANCH || "main";
async function gql<T>(query: string, variables: Record<string, unknown>): Promise<T> {
  let r: Response;
  try {
    r = await fetch("https://api.github.com/graphql", {
      method: "POST", cache: "no-store", signal: AbortSignal.timeout(25_000),
      headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, "Content-Type": "application/json", "User-Agent": "qudragen-site" },
      body: JSON.stringify({ query, variables }),
    });
  } catch { throw new StoreError("GitHub did not answer"); }
  const j = (await r.json().catch(() => ({}))) as { data?: T; errors?: { type?: string; message: string }[] };
  if (!r.ok || j.errors || !j.data) {
    console.error("admin: GitHub refused", r.status, j.errors?.map((e) => e.message).join("; "));
    throw new StoreError("GitHub refused the request");
  }
  return j.data;
}

type Snapshot = { head: string; files: { name: string; text: string }[] };
async function snapshot(): Promise<Snapshot> {
  const [owner, name] = process.env.GITHUB_REPO!.split("/");
  type R = { repository: { ref: { target: { oid: string } } | null; object: { entries: { name: string; object: { text?: string } }[] } | null } | null };
  const d = await gql<R>(
    `query($owner:String!,$name:String!,$ref:String!,$tree:String!){repository(owner:$owner,name:$name){ref(qualifiedName:$ref){target{oid}} object(expression:$tree){...on Tree{entries{name object{...on Blob{text}}}}}}}`,
    { owner, name, ref: `refs/heads/${branch()}`, tree: `${branch()}:${POSTS_DIR}` });
  if (!d.repository?.ref) throw new StoreError("GitHub branch not found");
  return { head: d.repository.ref.target.oid, files: (d.repository.object?.entries ?? []).filter((e) => e.name.endsWith(".json") && e.object.text).map((e) => ({ name: e.name, text: e.object.text! })) };
}

const root = process.cwd();
async function folder(): Promise<Snapshot> {
  const dir = path.join(/*turbopackIgnore: true*/ root, POSTS_DIR);
  const names = (await readdir(/*turbopackIgnore: true*/ dir)).filter((f) => f.endsWith(".json"));
  return { head: "", files: await Promise.all(names.map(async (name) => ({ name, text: await readFile(path.join(/*turbopackIgnore: true*/ dir, name), "utf8") }))) };
}

export async function loadPosts(): Promise<Saved[]> {
  const mode = storeMode();
  if (mode === "off") return [];
  return sort((await (mode === "github" ? snapshot() : folder())).files.map((f) => parse(f.text)));
}

/** `plan` sees the current posts and returns the change to write, so checks and write use the same state. */
export async function change(plan: (now: Map<string, Saved>) => Change) {
  const mode = storeMode();
  if (mode === "off") throw new StoreError("Saving is not set up");
  const s = await (mode === "github" ? snapshot() : folder());
  const c = plan(new Map(s.files.map((f) => [f.name.replace(/\.json$/, ""), parse(f.text)])));
  if (mode === "folder") {
    for (const f of c.add) { await mkdir(path.dirname(path.join(/*turbopackIgnore: true*/ root, f.path)), { recursive: true }); await writeFile(path.join(/*turbopackIgnore: true*/ root, f.path), f.data); }
    for (const p of c.remove) await unlink(path.join(/*turbopackIgnore: true*/ root, p));
    return;
  }
  await gql(`mutation($input:CreateCommitOnBranchInput!){createCommitOnBranch(input:$input){commit{oid}}}`, {
    input: {
      branch: { repositoryNameWithOwner: process.env.GITHUB_REPO, branchName: branch() }, expectedHeadOid: s.head, message: { headline: c.message },
      fileChanges: { additions: c.add.map((f) => ({ path: f.path, contents: f.data.toString("base64") })), deletions: c.remove.map((p) => ({ path: p })) },
    },
  });
}
