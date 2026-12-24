import type { Metadata } from "next";
import "./admin.css";
import { Admin, type Saved } from "@/components/admin/Admin";
import { Login } from "@/components/admin/Login";
import { adminReady, MIN_PASSWORD, signedIn } from "@/lib/admin/auth";
import { loadPosts, storeMode } from "@/lib/admin/store";

export const metadata: Metadata = { title: "Blog editor | Qudragen", description: null, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function Page() {
  const box = (title: string, text: string) => <div className="mx-auto flex min-h-[100dvh] max-w-[620px] flex-col justify-center px-5"><h1 className="t-lg">{title}</h1><p className="lead mt-4">{text}</p></div>;
  if (!adminReady()) return <main id="main" className="qg-admin">{box("The blog editor is switched off", `To switch it on, set ADMIN_PASSWORD (at least ${MIN_PASSWORD} characters) in the hosting settings and redeploy.`)}</main>;
  if (!(await signedIn())) return <main id="main" className="qg-admin"><Login /></main>;
  let posts: Saved[] | null = null;
  try { posts = await loadPosts(); } catch { /* shown below */ }
  return <main id="main" className="qg-admin">{posts ? <Admin initial={posts} mode={storeMode()} /> : box("Posts could not be loaded", "GitHub did not accept the connection. Reload in a minute. If it keeps happening, the GITHUB_TOKEN may have expired.")}</main>;
}
