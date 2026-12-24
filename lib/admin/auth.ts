import "server-only";
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/* One shared password for the blog editor. The session is a signed expiry
   time; the signing key comes from the password, so changing the password
   signs everyone out. */
const COOKIE = "qg_admin";
const DAYS = 7;
export const MIN_PASSWORD = 12;

let memo: { pw: string; key: Buffer } | undefined;
function key() {
  const pw = process.env.ADMIN_PASSWORD ?? "";
  if (pw.length < MIN_PASSWORD) return null;
  if (memo?.pw !== pw) memo = { pw, key: scryptSync(pw, "qudragen-admin-session", 32) };
  return memo.key;
}
const mac = (k: Buffer, v: string) => createHmac("sha256", k).update(v).digest();
export const adminReady = () => key() !== null;

export function checkPassword(given: unknown) {
  const k = key();
  if (!k || typeof given !== "string" || given.length > 500) return false;
  return timingSafeEqual(mac(k, given), mac(k, process.env.ADMIN_PASSWORD!));
}

export async function signIn() {
  const exp = String(Date.now() + DAYS * 864e5);
  (await cookies()).set(COOKIE, `${exp}.${mac(key()!, exp).toString("hex")}`, { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: DAYS * 86400 });
}
export async function signOut() { (await cookies()).delete(COOKIE); }

export async function signedIn() {
  const k = key();
  const [exp, sig] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!k || !/^\d+$/.test(exp ?? "") || !/^[0-9a-f]{64}$/.test(sig ?? "")) return false;
  return timingSafeEqual(mac(k, exp), Buffer.from(sig, "hex")) && Number(exp) > Date.now();
}
