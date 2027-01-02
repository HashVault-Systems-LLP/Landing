// What /threats shows: reads the sources in content/threats.ts, cleans them and sorts them into lists.
// Everything a source sends is untrusted. Text stays text (Astro escapes it), and a link counts only
// if it is https on that source's own site.
import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";
import { XMLParser } from "fast-xml-parser";
import { kev, sources as allSources, type NewsKind, type Source, type Topic } from "../content/threats";

const DAY = 24 * 60 * 60 * 1000;
export const EXPLOITED_DAYS = 30;
const ITEM_DAYS = 60;
const PER_SOURCE = 3;
const FROM_CERT_IN = 7; // a list of its own, with nobody to crowd out

export type Exploited = { id: string; title: string; url: string; day: string; what: string; ransomware: boolean; take?: string };
export type Item = { id: string; title: string; url: string; source: string; day: string; at: number; topic: Topic; news: boolean; take?: string };
export type Take = { cve?: string | undefined; url?: string | undefined; title: string; date: string; topic: "ai" | "research"; text: string };
export type Feed = {
  exploited: Exploited[];
  items: Item[];
  /** Ids of sources we have nothing from. */
  failed: string[];
  /** Some source didn't answer, so its last good items are showing. */
  stale: boolean;
  at: number;
};
type Row = { title: string; link: string; date: string };

/* ---------- Text and dates ---------- */

const NAMED: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", hellip: "…" };
const decode = (s: string) =>
  s.replace(/&(?:#x([\da-f]{1,6})|#(\d{1,7})|([a-z]+));/gi, (all, hex, dec, name) => {
    if (name) return NAMED[name.toLowerCase()] ?? all;
    const n = hex ? Number.parseInt(hex, 16) : Number(dec);
    return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : all;
  });

// Titles arrive escaped once (XML) or twice (HTML inside XML). Formatting tags go; any other tag is
// part of what the author wrote, like "<script>" in a post about XSS.
const plain = (s: string) =>
  decode(decode(s).replace(/<\/?(?:a|b|br|code|em|i|span|strong|sub|sup)\b[^>]*>/gi, " "))
    .replace(/\s+/g, " ")
    .trim();

const utcDay = (at: number) => new Date(at).toISOString().slice(0, 10);
const indiaDay = (at: number) => new Date(at).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

/** "2026-12-29" → "29 Dec". */
export const shortDay = (day: string) => new Date(`${day}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

export const indiaTime = (at: number) =>
  new Date(at).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });

const nist = (cve: string) => `https://nvd.nist.gov/vuln/detail/${cve}`;
const CVE = /^CVE-\d{4}-\d{4,}$/;

/* ---------- One reader per kind of source ---------- */

export function parseKev(json: string, now: number): Exploited[] {
  const list = (JSON.parse(json) as { vulnerabilities: Record<string, string>[] }).vulnerabilities;
  const from = utcDay(now - (EXPLOITED_DAYS - 1) * DAY);
  return list
    .filter((v) => CVE.test(v["cveID"] ?? "") && /^\d{4}-\d\d-\d\d$/.test(v["dateAdded"] ?? "") && v["dateAdded"]! >= from)
    .map((v) => {
      const maker = plain(v["vendorProject"] ?? "");
      const product = plain(v["product"] ?? "");
      return {
        id: v["cveID"]!,
        title: /^multiple products$/i.test(product) ? `Several ${maker} products` : `${product}, by ${maker}`,
        url: nist(v["cveID"]!),
        day: v["dateAdded"]!,
        what: plain(v["shortDescription"] ?? ""),
        ransomware: v["knownRansomwareCampaignUse"] === "Known",
      };
    })
    .sort((a, b) => b.day.localeCompare(a.day));
}

// Entities are left alone here and decoded by plain(), so a feed can't define its own.
const xml = new XMLParser({
  ignoreAttributes: false,
  parseTagValue: false,
  trimValues: false,
  processEntities: false,
  isArray: (name) => ["item", "entry", "link"].includes(name),
});
type Node = string | { "#text"?: string; [attribute: `@_${string}`]: string | undefined };
const text = (n: Node | undefined) => (typeof n === "object" ? n["#text"] : n) ?? "";

export function parseFeed(body: string): Row[] {
  const doc = xml.parse(body);
  const entries: Record<string, Node | Node[]>[] = doc.rss?.channel?.item ?? doc.feed?.entry ?? [];
  return entries.map((e) => {
    const links = (e["link"] ?? []) as Node[];
    const atom = links.find((l) => typeof l === "object" && l["@_href"] && (l["@_rel"] ?? "alternate") === "alternate");
    return {
      title: text(e["title"] as Node),
      link: typeof atom === "object" ? (atom["@_href"] ?? "") : text(links[0]),
      date: text((e["pubDate"] ?? e["published"] ?? e["updated"]) as Node),
    };
  });
}

export function parseAnthropic(html: string): Row[] {
  return html.split("<article").flatMap((part) => {
    const date = /<time[^>]*>([^<]+)<\/time>/.exec(part)?.[1];
    const link = /<a\b[^>]*href="(\/research\/[^"]+)"[^>]*>([^<]+)<\/a>/.exec(part);
    return date && link ? [{ title: link[2]!, link: link[1]!, date: `${date} UTC` }] : [];
  });
}

export function parseCertIn(html: string): Row[] {
  return html.split(/(?=<a href="\/s2cMainServlet\?pageid=PUBVLNOTES02)/).flatMap((part) => {
    const link = /^<a href="([^"]+)"/.exec(part)?.[1];
    const date = /\(([A-Z][a-z]+)\s+(\d{1,2}),\s+(\d{4})\)/.exec(part);
    const title = /padding-left: 20px">([^<]+)</.exec(part)?.[1];
    return link && date && title ? [{ title, link, date: `${date[1]} ${date[2]}, ${date[3]} UTC` }] : [];
  });
}

/** CERT-In has one page a year. In January last year's is read too, or the list would start empty. */
export function certInUrls(now: number): string[] {
  const [year, month] = indiaDay(now).split("-").map(Number) as [number, number];
  const base = allSources.find((s) => s.read === "certin")!.feed;
  return (month === 1 ? [year, year - 1] : [year]).map((y) => `${base}${y}`);
}

/* ---------- Sorting ---------- */

function safeLink(link: string, source: Source): string | undefined {
  try {
    const url = new URL(decode(link).trim(), source.home);
    if (url.protocol === "http:") url.protocol = "https:";
    const ours = url.hostname === source.host || url.hostname.endsWith(`.${source.host}`);
    return url.protocol === "https:" && ours && !url.username && !url.port ? url.href : undefined;
  } catch {
    return undefined;
  }
}

const ABOUT_AI = /\b(?:AI|A\.I\.|LLMs?|GPT(?:-\d\S*)?|ChatGPT|Claude|Gemini|Copilot|MCP|agentic|prompt injections?|machine learning|artificial intelligence)\b/i;
const NOT_A_POST = /^re:|^webinar\b|stormcast/i;

/** A source's rows, cleaned: recent, safe to link, newest first. */
export function pick(source: Source, rows: Row[], now: number): Item[] {
  return rows
    .flatMap((row): Item[] => {
      // SANS ends its titles with the date: "…, (Tue, Dec 29th)"
      const title = plain(row.title).replace(/,? \(\w{3}, \w{3} \d{1,2}\w{2}\)$/, "");
      const url = row.link.trim() && safeLink(row.link, source);
      const at = Date.parse(row.date.trim());
      if (!title || !url || NOT_A_POST.test(title) || !(at > now - ITEM_DAYS * DAY && at < now + DAY)) return [];
      const topic = source.topic === "research" && ABOUT_AI.test(title) ? "ai" : source.topic;
      return [{ id: url, title, url, source: source.name, day: indiaDay(at), at, topic, news: !!source.news }];
    })
    .sort((a, b) => b.at - a.at);
}

/** What the lists show: a few from each source, so none crowds out the rest, and anything with our take. */
export function shortlist(items: Item[]): Item[] {
  const shown = new Map<string, number>();
  return items.filter((i) => {
    if (i.take) return true;
    const n = (shown.get(i.source) ?? 0) + 1;
    shown.set(i.source, n);
    return n <= (i.topic === "india" ? FROM_CERT_IN : PER_SOURCE);
  });
}

// What a headline is about, most telling words first: "Fake support staff steal data" is a scam.
const KINDS: [NewsKind, RegExp][] = [
  ["arrest", /\b(?:arrest\w*|indict\w*|sentenced|jailed|charged|extradited|pleads? guilty|sanction\w*|seize[sd]?|takedown)\b/i],
  ["scam", /\b(?:phish\w*|vishing|scam\w*|fake|fraud\w*|impersonat\w*|social engineering)\b/i],
  ["malware", /\b(?:ransomware|malware|botnets?|backdoor\w*|trojans?|spyware|worms?|wipers?|infostealers?|supply chain)\b/i],
  ["breach", /\b(?:breach\w*|leak\w*|stolen|steals?|stole|data theft|hack|hacked)\b/i],
  ["ai", ABOUT_AI],
  ["flaw", /\b(?:flaws?|vulnerabilit\w+|zero-days?|0-days?|bugs?|exploit\w*|CVE-\d+-\d+)\b/i],
];
const NEWS_DAYS = 14;
const BANNERS = 4;

/** The stories that get a banner: one of each kind, so no drawing shows twice, and ours first. */
export function mainNews(items: Item[], now: number): (Item & { kind: NewsKind })[] {
  const byKind = new Map<NewsKind, Item & { kind: NewsKind }>();
  const recent = items.filter((i) => i.news && i.at > now - NEWS_DAYS * DAY);
  for (const i of [...recent.filter((i) => i.take), ...recent.filter((i) => !i.take)]) {
    const kind = KINDS.find(([, words]) => words.test(i.title))?.[0];
    if (kind && !byKind.has(kind)) byKind.set(kind, { ...i, kind });
  }
  return [...byKind.values()].slice(0, BANNERS);
}

/** One entry per day for the picture, oldest first. */
export function exploitedDays(rows: Exploited[], now: number) {
  return Array.from({ length: EXPLOITED_DAYS }, (_, i) => {
    const day = utcDay(now - (EXPLOITED_DAYS - 1 - i) * DAY);
    return { day, count: rows.filter((r) => r.day === day).length };
  });
}

/**
 * Puts each take on its item. A take whose item has left the feed, or was never in it, becomes a row
 * of its own under AI or research. Exploited stays CISA's list alone.
 */
export function withTakes(feed: Pick<Feed, "exploited" | "items">, takes: Take[], now: number): Pick<Feed, "exploited" | "items"> {
  const exploited = feed.exploited.map((e) => ({ ...e }));
  const items = feed.items.map((i) => ({ ...i }));
  for (const t of takes) {
    const hit = exploited.find((e) => e.id === t.cve) ?? items.find((i) => i.url === t.url);
    const url = t.url ?? (t.cve && nist(t.cve));
    const at = Date.parse(t.date);
    if (hit) hit.take = t.text;
    else if (url && at > now - ITEM_DAYS * DAY) items.push({ id: url, title: t.title, url, source: "HashVault", day: t.date, at, topic: t.topic, news: true, take: t.text });
  }
  return { exploited, items: items.sort((a, b) => b.at - a.at) };
}

/* ---------- Reading the sources ---------- */

const MAX_BYTES = 6 * 1024 * 1024; // CISA's list is 2 MB

// Node gives each address of a site 250 ms to connect before it tries the next. From Vercel's US servers
// CERT-In can take longer, and one of its addresses often never answers outside India.
setDefaultAutoSelectFamilyAttemptTimeout(1_000);

async function readUrl(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; feed-reader/1.0)" },
    signal: AbortSignal.timeout(8_000),
  });
  if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
  const charset = /charset=([\w-]+)/i.exec(res.headers.get("content-type") ?? "")?.[1] ?? "utf-8";
  const decoder = new TextDecoder(charset);
  const reader = res.body.getReader();
  let out = "";
  let size = 0;
  for (let part = await reader.read(); !part.done; part = await reader.read()) {
    size += part.value.length;
    if (size > MAX_BYTES) {
      await reader.cancel();
      throw new Error("Too large");
    }
    out += decoder.decode(part.value, { stream: true });
  }
  return out + decoder.decode();
}

const parsers = { feed: parseFeed, anthropic: parseAnthropic, certin: parseCertIn } as const;

/** CERT-In answers 500 for a year with no advisories yet, so in January only last year's page has to load. */
async function readCertIn(read: typeof readUrl, now: number): Promise<Row[]> {
  const [thisYear, lastYear] = certInUrls(now) as [string, string?];
  if (!lastYear) return parseCertIn(await read(thisYear));
  const pages = await Promise.all([read(thisYear).catch(() => ""), read(lastYear)]);
  return pages.flatMap(parseCertIn);
}

// Each source's last good answer, in memory per function instance.
const lastGood = new Map<string, unknown>();

export async function collect(sources: readonly Source[], read = readUrl, now = Date.now()): Promise<Feed> {
  const failed: string[] = [];
  let stale = false;
  const from = async <T>(id: string, load: () => Promise<T[]>): Promise<T[]> => {
    try {
      const rows = await load();
      // A page that loads with nothing on it has changed its layout: treat it as down.
      if (!rows.length) throw new Error("Nothing readable on it");
      lastGood.set(id, rows);
      return rows;
    } catch (err) {
      console.error(`[threats] ${id}:`, err);
      const kept = lastGood.get(id) as T[] | undefined;
      if (kept) stale = true;
      else failed.push(id);
      return kept ?? [];
    }
  };

  const [exploited, ...lists] = await Promise.all([
    from(kev.id, async () => parseKev(await read(kev.feed), now)),
    ...sources.map(async (s) => {
      const load = s.read === "certin" ? () => readCertIn(read, now) : async () => parsers[s.read](await read(s.feed));
      const rows = await from(s.id, load);
      return pick(s, rows, now);
    }),
  ]);
  const byUrl = new Map(lists.flat().map((i) => [i.url, i]));
  return { exploited, items: [...byUrl.values()].sort((a, b) => b.at - a.at), failed, stale, at: now };
}

// Vercel's cache answers most visits. This copy covers the rest, so an odd address like
// /threats?x=1 can't make us ask every source again.
const KEEP_MS = 5 * 60 * 1000;
let held: { at: number; feed: Promise<Feed> } | undefined;

export function getFeed(): Promise<Feed> {
  if (!held || Date.now() - held.at > KEEP_MS) held = { at: Date.now(), feed: collect(allSources) };
  return held.feed;
}
