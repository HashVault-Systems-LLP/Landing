import type { APIRoute } from "astro";
import { contactEmail } from "../../content/site";

// Subdomain finder on /resources: looks a domain up in crt.name's passive index of
// Certificate Transparency names. crt.name sends no CORS headers, so the browser can't call
// it directly; this route does it from the server. The free API allows 100 requests per IP
// per day, and every visitor shares our server's IP, so results are cached per domain and
// each visitor gets a few lookups an hour. The host is fixed and the domain is validated,
// so nothing the visitor types can redirect the request.
export const prerender = false;

const UPSTREAM = "https://crt.name/v1/search";
const MAX_RESULTS = 2000;

// A hostname: dot-separated labels, ending in a TLD that starts with a letter.
const HOSTNAME =
  /^(?=.{4,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$/;

// "https://www.Acme.com/login" → "www.acme.com".
function toHostname(input: string): string {
  let v = input.trim().toLowerCase();
  v = v.replace(/^[a-z][a-z0-9+.-]*:\/\//, "");
  v = v.split(/[/?#]/, 1)[0] ?? "";
  v = v.replace(/:\d+$/, "").replace(/\.$/, "");
  return v.startsWith("*.") ? v.slice(2) : v;
}

type Subdomain = { name: string; firstSeen: string };
type Result = { apex: string; total: number; subdomains: Subdomain[] };

// Per-domain cache, in memory per function instance.
const CACHE_MS = 60 * 60 * 1000;
const CACHE_MAX = 300;
const cache = new Map<string, { at: number; result: Result }>();

// Per-IP limit, same approach as /api/contact.
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 10;
const recent = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

const json = (body: object, status = 200, cacheable = false) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": cacheable ? "public, s-maxage=3600" : "no-store",
    },
  });

class UpstreamError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

async function lookup(apex: string): Promise<Response> {
  const url = `${UPSTREAM}?apex=${encodeURIComponent(apex)}&format=json&dates=1`;
  return fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(15_000),
  });
}

async function search(host: string): Promise<Result> {
  let apex = host;
  let res = await lookup(apex);

  // crt.name only takes a registrable domain and names it in the error
  // ("invalid apex: not an apex (eTLD+1 is example.com)"), so retry once with that.
  if (res.status === 400) {
    const text = await res.text();
    const suggested = /eTLD\+1 is ([a-z0-9.-]+)/i.exec(text)?.[1]?.toLowerCase();
    if (!suggested || suggested === apex || !HOSTNAME.test(suggested)) {
      throw new UpstreamError(
        "That doesn't look like a registered domain. Try something like example.com.",
        400,
      );
    }
    apex = suggested;
    const hit = cache.get(apex);
    if (hit && Date.now() - hit.at < CACHE_MS) return hit.result;
    res = await lookup(apex);
  }

  if (res.status === 429) {
    throw new UpstreamError(
      `Today's free lookups are used up. Try again tomorrow, or email ${contactEmail} and we'll run it for you.`,
      503,
    );
  }
  if (!res.ok) {
    throw new UpstreamError(
      "The certificate index didn't answer. Please try again in a minute.",
      502,
    );
  }

  const rows = (await res.json()) as unknown;
  const list = Array.isArray(rows) ? rows : [];
  const seen = new Map<string, string>();
  for (const row of list) {
    const name = typeof row?.sub === "string" ? row.sub.toLowerCase() : "";
    if (!name || (name !== apex && !name.endsWith(`.${apex}`))) continue;
    const firstSeen = typeof row?.first_seen === "string" ? row.first_seen : "";
    if (!seen.has(name)) seen.set(name, firstSeen);
  }
  const subdomains = [...seen]
    .map(([name, firstSeen]) => ({ name, firstSeen }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return {
    apex,
    total: subdomains.length,
    subdomains: subdomains.slice(0, MAX_RESULTS),
  };
}

export const GET: APIRoute = async ({ url, clientAddress }) => {
  const host = toHostname(url.searchParams.get("domain") ?? "");
  if (!HOSTNAME.test(host)) {
    return json({ error: "Enter a domain like example.com." }, 400);
  }

  const hit = cache.get(host);
  if (hit && Date.now() - hit.at < CACHE_MS) return json(hit.result, 200, true);

  if (rateLimited(clientAddress)) {
    return json(
      { error: "That's a lot of lookups. Please wait an hour and try again." },
      429,
    );
  }

  try {
    const result = await search(host);
    if (cache.size >= CACHE_MAX) {
      const oldest = cache.keys().next().value;
      if (oldest) cache.delete(oldest);
    }
    cache.set(host, { at: Date.now(), result });
    if (result.apex !== host) cache.set(result.apex, { at: Date.now(), result });
    return json(result, 200, true);
  } catch (err) {
    if (err instanceof UpstreamError) return json({ error: err.message }, err.status);
    console.error("[subdomains] Lookup failed:", err);
    return json(
      { error: "The lookup timed out. Please try again in a minute." },
      504,
    );
  }
};
