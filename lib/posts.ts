import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Post, PostCard } from "./doc";

/* Articles live one per file in content/posts and are written by /admin.
   Pages read them while the site builds. */
export const POSTS_DIR = "content/posts";
export const newestFirst = (a: Post, b: Post) => b.date.localeCompare(a.date) || b.created.localeCompare(a.created);

const dir = path.join(process.cwd(), "content", "posts");
const read = () => readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(path.join(dir, f), "utf8")) as Post).sort(newestFirst);
let cache: Post[] | undefined;
export const getPosts = () => (process.env.NODE_ENV === "development" ? read() : (cache ??= read()));
export const getCards = (): PostCard[] => getPosts().map(({ doc: _d, ...p }) => p);
