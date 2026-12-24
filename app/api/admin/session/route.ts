import { checkPassword, signIn, signOut } from "@/lib/admin/auth";
import { clientIp, limiter, readJson, reply, sameOrigin } from "@/lib/http";

const perIp = limiter(6, 10 * 60_000);
const overall = limiter(40, 10 * 60_000);

export async function POST(request: Request) {
  if (!sameOrigin(request, true)) return reply(403, { error: "origin" });
  const data = await readJson(request, 2000);
  if (data instanceof Response) return data;
  if (perIp(clientIp(request)) || overall("all")) return reply(429, { error: "Too many tries. Wait 10 minutes and try again." });
  if (!checkPassword(data.password)) return reply(401, { error: "That password is not right." });
  await signIn();
  return reply(200, { ok: true });
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request, true)) return reply(403, { error: "origin" });
  await signOut();
  return reply(200, { ok: true });
}
