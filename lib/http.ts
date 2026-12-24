/* Request guards shared by the API routes. */
export const reply = (status: number, body: Record<string, unknown>) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Browsers always send Origin on POST and DELETE. `strict` refuses requests without one. */
export function sameOrigin(request: Request, strict = false) {
  const origin = request.headers.get("origin");
  if (!origin) return !strict;
  return URL.parse(origin)?.host === (request.headers.get("x-forwarded-host") ?? request.headers.get("host"));
}

export const clientIp = (request: Request) => request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";

/* Per server instance. Put a shared store or a firewall rule in front if the
   site ever runs on several instances and draws targeted abuse. */
export function limiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return (key: string) => {
    const now = Date.now();
    if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > windowMs) hits.delete(k);
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= max) return true;
    hits.set(key, [...recent, now]);
    return false;
  };
}

export async function readJson(request: Request, maxBytes: number): Promise<Record<string, unknown> | Response> {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415, { error: "type" });
  if (Number(request.headers.get("content-length") ?? 0) > maxBytes) return reply(413, { error: "size" });
  try {
    const raw = await request.text();
    if (raw.length > maxBytes) return reply(413, { error: "size" });
    const data = JSON.parse(raw);
    if (data && typeof data === "object" && !Array.isArray(data)) return data;
  } catch { /* fall through */ }
  return reply(400, { error: "json" });
}
