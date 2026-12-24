import { createHash } from "node:crypto";
import { signedIn } from "@/lib/admin/auth";
import { change, postPath, revOf, StoreError, type Change } from "@/lib/admin/store";
import { cleanDoc, plainText, readMinutes, siteImage, slugify, summary, type Post } from "@/lib/doc";
import { CATS } from "@/lib/format";
import { readJson, reply, sameOrigin } from "@/lib/http";

const MAX_BYTES = 4_400_000;
class Refused extends Error { constructor(public status: number, message: string) { super(message); } }

/** Turns a pasted or uploaded picture into a file named after its contents. */
function imageFile(src: unknown, add: Change["add"]): string | null {
  if (siteImage(src)) return src;
  const m = typeof src === "string" ? /^data:image\/(webp|jpeg|png);base64,([A-Za-z0-9+/=]+)$/.exec(src) : null;
  if (!m) return null;
  const data = Buffer.from(m[2], "base64");
  const real = data.subarray(0, 4).toString("latin1") === "RIFF" && data.subarray(8, 12).toString("latin1") === "WEBP" ? "webp"
    : data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff ? "jpg" : data.subarray(1, 4).toString("latin1") === "PNG" ? "png" : null;
  if (!real) return null;
  const url = `/blog/i-${createHash("sha256").update(data).digest("hex").slice(0, 20)}.${real}`;
  if (!add.some((f) => f.path === `public${url}`)) add.push({ path: `public${url}`, data });
  return url;
}

async function guard(request: Request) {
  if (!sameOrigin(request, true)) return reply(403, { error: "This request did not come from the editor." });
  if (!(await signedIn())) return reply(401, { error: "You have been signed out. Sign in again; your draft is safe." });
  return null;
}
function failed(e: unknown) {
  if (e instanceof Refused) return reply(e.status, { error: e.message });
  if (!(e instanceof StoreError)) console.error("admin: save failed", e);
  return reply(502, { error: "The post could not be saved. Your draft is safe. Try again in a minute." });
}

export async function POST(request: Request) {
  const no = await guard(request);
  if (no) return no;
  const data = await readJson(request, MAX_BYTES);
  if (data instanceof Response) return data.status === 413 ? reply(413, { error: "The new images are too big together. Remove one or publish in two goes." }) : data;

  const str = (k: string, max: number) => (typeof data[k] === "string" ? (data[k] as string).replace(/\s+/g, " ").trim().slice(0, max) : "");
  const add: Change["add"] = [];
  const doc = cleanDoc(data.doc, (s) => imageFile(s, add));
  const cover = imageFile(data.cover, add);
  const title = str("title", 200), cat = str("cat", 40), date = str("date", 10), author = str("author", 80);
  const editing = typeof data.rev === "string" && data.rev !== "";
  const slug = editing ? str("slug", 200) : slugify(str("slug", 200) || title);
  const today = new Date(Date.now() + 5.5 * 36e5).toISOString().slice(0, 10);

  if (!title) return reply(422, { error: "Add a title." });
  if (!/^[a-z0-9-]+$/.test(slug)) return reply(422, { error: "The web address needs letters or numbers." });
  if (!plainText(doc).trim()) return reply(422, { error: "Write something in the post." });
  if (!cover) return reply(422, { error: "Add a cover image." });
  if (!Object.hasOwn(CATS, cat)) return reply(422, { error: "Choose a category." });
  if (!author) return reply(422, { error: "Add the writer's name." });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)) || date > today) return reply(422, { error: "Choose a date that is today or earlier." });

  let post!: Post, text = "";
  try {
    await change((now) => {
      const old = now.get(slug);
      if (editing && !old) throw new Refused(409, "This post was removed from the site by someone else. Go back and publish it as a new post.");
      if (editing && old!.rev !== data.rev) throw new Refused(409, "Someone else changed this post after you opened it. Go back to all posts and reload the page before editing again.");
      if (!editing && old) throw new Refused(409, "Another post already uses this web address. Change it in the settings.");
      post = {
        slug, title, date, created: old?.post.created ?? new Date().toISOString(), description: str("description", 300) || summary(doc), author,
        min: readMinutes(doc), cat, tags: old?.post.tags ?? [], cover, cta: str("cta", 60) || "Contact Us", doc,
      };
      text = JSON.stringify(post, null, 2) + "\n";
      return { add: [...add, { path: postPath(slug), data: Buffer.from(text) }], remove: [], message: `${old ? "Update" : "Publish"} post: ${title}`.slice(0, 120) };
    });
  } catch (e) { return failed(e); }
  return reply(200, { post, rev: revOf(text) });
}

/** Takes a post off the site. The editor keeps it as a draft. */
export async function DELETE(request: Request) {
  const no = await guard(request);
  if (no) return no;
  const data = await readJson(request, 2000);
  if (data instanceof Response) return data;
  const slug = String(data.slug ?? "");
  try {
    await change((now) => {
      const old = now.get(slug);
      if (!old) throw new Refused(409, "This post is already off the site.");
      if (old.rev !== data.rev) throw new Refused(409, "Someone else changed this post after you opened it. Reload the page first.");
      if (now.size <= 4) throw new Refused(409, "The home page needs at least four posts. Publish another one first.");
      return { add: [], remove: [postPath(slug)], message: `Unpublish post: ${old.post.title}`.slice(0, 120) };
    });
  } catch (e) { return failed(e); }
  return reply(200, { ok: true });
}
