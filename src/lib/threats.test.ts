// Run with `bun test`. The samples are real entries from each source, cut short.
import assert from "node:assert/strict";
import { test } from "node:test";
import type { Source } from "../content/threats";
import {
  certInUrls,
  collect,
  exploitedDays,
  mainNews,
  parseAnthropic,
  parseCertIn,
  parseFeed,
  parseKev,
  pick,
  shortlist,
  withTakes,
} from "./threats";

const NOW = Date.parse("2026-12-30T15:00:00Z");

const source = (over: Partial<Source> = {}): Source => ({
  id: "blog",
  name: "A blog",
  home: "https://example.com/blog",
  feed: "https://example.com/feed",
  host: "example.com",
  topic: "research",
  read: "feed",
  ...over,
});

const rss = (items: string) => `<?xml version="1.0"?><rss version="2.0"><channel><title>Feed</title>${items}</channel></rss>`;
const item = (title: string, link: string, date = "Tue, 29 Dec 2026 10:00:00 GMT") =>
  `<item><title>${title}</title><link>${link}</link><pubDate>${date}</pubDate></item>`;

const kev = JSON.stringify({
  vulnerabilities: [
    { cveID: "CVE-2026-149358", vendorProject: "CAREL", product: "boss Supervisors", dateAdded: "2026-12-29", shortDescription: "CAREL boss supervisors contain a use of weak credentials vulnerability.", knownRansomwareCampaignUse: "Unknown" },
    { cveID: "CVE-2026-100001", vendorProject: "Apple", product: "Multiple Products", dateAdded: "2026-12-10", shortDescription: "Apple products contain a flaw.", knownRansomwareCampaignUse: "Known" },
    { cveID: "CVE-2021-44228", vendorProject: "Apache", product: "Log4j2", dateAdded: "2021-12-10", shortDescription: "Old.", knownRansomwareCampaignUse: "Known" },
    { cveID: "\"><script>", vendorProject: "x", product: "y", dateAdded: "2026-12-29", shortDescription: "", knownRansomwareCampaignUse: "Unknown" },
  ],
});

test("CISA: the last 30 days, newest first, each linked to NIST", () => {
  const rows = parseKev(kev, NOW);
  assert.deepEqual(rows.map((r) => r.id), ["CVE-2026-149358", "CVE-2026-100001"]);
  assert.equal(rows[0]?.title, "boss Supervisors, by CAREL");
  assert.equal(rows[0]?.url, "https://nvd.nist.gov/vuln/detail/CVE-2026-149358");
  assert.equal(rows[1]?.title, "Several Apple products");
  assert.equal(rows[1]?.ransomware, true);
});

test("the picture gets 30 days, ending today, and counts every flaw once", () => {
  const days = exploitedDays(parseKev(kev, NOW), NOW);
  assert.equal(days.length, 30);
  assert.equal(days[0]?.day, "2026-12-01");
  assert.equal(days[29]?.day, "2026-12-30");
  assert.equal(days[28]?.count, 1);
  assert.equal(days.reduce((n, d) => n + d.count, 0), 2);
});

test("RSS, with CDATA and an escaped character", () => {
  const rows = parseFeed(rss(item("<![CDATA[Scan or Attack&#x3f; 51 Requests &#x5b;Guest Diary&#x5d;, (Tue, Dec 29th)]]>", "https://isc.sans.edu/diary/rss/33658")));
  const [row] = pick(source({ host: "sans.edu" }), rows, NOW);
  assert.equal(row?.title, "Scan or Attack? 51 Requests [Guest Diary]");
  assert.equal(row?.day, "2026-12-29");
});

test("Atom, with the link in an attribute", () => {
  const xml = `<?xml version="1.0"?><feed xmlns="http://www.w3.org/2005/Atom"><entry><title type="html">Linux &amp;amp; IP</title><link href="https://projectzero.google/x.json" rel="self"/><link href="https://projectzero.google/2026/12/a.html" rel="alternate"/><published>2026-12-18T00:00:00-08:00</published></entry></feed>`;
  const [row] = pick(source({ host: "projectzero.google" }), parseFeed(xml), NOW);
  assert.equal(row?.title, "Linux & IP");
  assert.equal(row?.url, "https://projectzero.google/2026/12/a.html");
});

test("Anthropic's page, which has no feed", () => {
  const html = `<article class="a"><header><time>Dec 22, 2026</time></header><figure></figure><h3><a class="b" href="/research/oss-scanner-dec-2026">OSS Scanner: Early results and updates</a></h3></article><article><a href="/research/no-date">No date</a></article>`;
  const [row, ...rest] = pick(source({ host: "anthropic.com", home: "https://www.anthropic.com/research/team/frontier-red-team" }), parseAnthropic(html), NOW);
  assert.equal(row?.url, "https://www.anthropic.com/research/oss-scanner-dec-2026");
  assert.equal(row?.day, "2026-12-22");
  assert.equal(rest.length, 0);
});

test("CERT-In's list page, which has no feed", () => {
  const html = `<li><a href="/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2026-0067">
<span class=contentTD><b><span class = verblue2>CERT-In Advisory CIAD-2026-0067</b></span></a></li></span>
<td><span class="contentTD,DateContent">&nbsp;&nbsp;&nbsp; (December  21, 2026)
</span></td>
<DIV style="height: 30px; overflow: hidden"><span
style="padding-left: 20px">Multiple Vulnerabilities in Apple Products</span></DIV>`;
  const [row] = pick(source({ host: "cert-in.org.in", home: "https://www.cert-in.org.in/" }), parseCertIn(html), NOW);
  assert.equal(row?.title, "Multiple Vulnerabilities in Apple Products");
  assert.equal(row?.day, "2026-12-21");
  assert.equal(row?.url, "https://www.cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2026-0067");
});

test("CERT-In on 1 January reads the old year too, by Indian time", () => {
  const years = (iso: string) => certInUrls(Date.parse(iso)).map((u) => u.slice(-4));
  assert.deepEqual(years("2026-12-30T15:00:00Z"), ["2026"]);
  assert.deepEqual(years("2026-12-31T19:00:00Z"), ["2027", "2026"]);
  assert.deepEqual(years("2027-02-01T06:00:00Z"), ["2027"]);
});

test("markup in a title stays text, and formatting tags go", () => {
  const [row] = pick(source(), parseFeed(rss(item("&lt;script&gt;alert(1)&lt;/script&gt; and <![CDATA[<em>more</em>]]>", "https://example.com/a"))), NOW);
  assert.equal(row?.title, "<script>alert(1)</script> and more");
});

test("links that aren't https on the source's own site are dropped", () => {
  const bad = ["javascript:alert(1)", "https://evil.test/a", "https://notexample.com/a", "https://example.com.evil.test/a", "https://user:pw@example.com/a", ""];
  assert.equal(pick(source(), parseFeed(rss(bad.map((l) => item("Bad", l)).join(""))), NOW).length, 0);
  const [ok] = pick(source(), parseFeed(rss(item("Fine", "http://www.example.com/a"))), NOW);
  assert.equal(ok?.url, "https://www.example.com/a");
});

test("replies, podcasts, adverts, old posts and floods are left out", () => {
  const xml = rss(
    [
      item("Re: CVE-2026-1", "https://example.com/re"),
      item("ISC Stormcast For Tuesday", "https://example.com/pod"),
      item("Webinar: Buy our thing", "https://example.com/ad"),
      item("Old", "https://example.com/old", "Tue, 01 Sep 2026 10:00:00 GMT"),
      item("Undated", "https://example.com/undated", "soon"),
      ...Array.from({ length: 9 }, (_, i) => item(`Post ${i}`, `https://example.com/${i}`)),
    ].join(""),
  );
  assert.deepEqual(shortlist(pick(source(), parseFeed(xml), NOW)).map((r) => r.title), ["Post 0", "Post 1", "Post 2"]);
});

test("an AI title moves to the AI list, an ordinary one stays", () => {
  const rows = pick(source(), parseFeed(rss(item("AI-enabled attacks", "https://example.com/1") + item("Maintaining email servers", "https://example.com/2"))), NOW);
  assert.deepEqual(rows.map((r) => r.topic), ["ai", "research"]);
});

test("a take joins its own item; one without an item gets a row, never under Exploited", () => {
  const exploited = parseKev(kev, NOW);
  const items = pick(source(), parseFeed(rss(item("Post", "https://example.com/a"))), NOW);
  const out = withTakes(
    { exploited, items },
    [
      { cve: "CVE-2026-149358", title: "", date: "2026-12-30", topic: "research", text: "Check the panel." },
      { url: "https://example.com/a", title: "", date: "2026-12-30", topic: "research", text: "Read this." },
      { cve: "CVE-2020-0001", title: "Older flaw", date: "2026-12-30", topic: "research", text: "Still about." },
      { url: "https://example.com/gone", title: "Long gone", date: "2026-01-01", topic: "ai", text: "Expired." },
    ],
    NOW,
  );
  assert.equal(out.exploited[0]?.take, "Check the panel.");
  assert.equal(out.exploited.length, exploited.length);
  assert.equal(out.items.find((i) => i.title === "Post")?.take, "Read this.");
  const own = out.items.find((i) => i.title === "Older flaw");
  assert.equal(own?.url, "https://nvd.nist.gov/vuln/detail/CVE-2020-0001");
  assert.equal(out.items.length, 2);
});

test("main news: one banner per kind of story, recent, from news sources, takes first", () => {
  const news = source({ news: true });
  const from = (s: Source, titles: [string, string?][]) =>
    titles.flatMap(([t, date], i) => pick(s, parseFeed(rss(item(t, `https://example.com/${encodeURIComponent(t)}${i}`, date))), NOW));
  const items = [
    ...from(news, [
      ["Fake IT support hackers moved 44 GB of data to the cloud in 80 minutes"],
      ["Apache Software Foundation discloses breach, resets credentials"],
      ["Another firm reports a breach"],
      ["26-year-old Linux glibc flaw gives hackers root on most distros"],
      ["Happy 17th Birthday to KrebsOnSecurity.com"],
      ["Alleged ShinyHunters Members Indicted as Murder-for-Hire Details Emerge", "Tue, 22 Dec 2026 10:00:00 GMT"],
      ["AI Attack Tools are Making Margin Calls on Tech Debt", "Fri, 18 Dec 2026 10:00:00 GMT"],
      ["Botnet taken apart", "Tue, 01 Dec 2026 10:00:00 GMT"],
    ]),
    ...from(source(), [["CVE-2026-114632: Audio::Scan flaw"]]),
  ];
  assert.deepEqual(mainNews(items, NOW).map((b) => b.kind), ["scam", "breach", "flaw", "arrest"]);
  const taken = items.map((i) => (i.title.startsWith("AI") ? { ...i, take: "Ours." } : i));
  assert.deepEqual(mainNews(taken, NOW).map((b) => b.kind), ["ai", "scam", "breach", "flaw"]);
});

test("a big story keeps its banner when its source posts more, though the list has moved on", () => {
  const xml = rss(
    item("Airline discloses breach", "https://example.com/big", "Tue, 29 Dec 2026 06:00:00 GMT") +
      Array.from({ length: 5 }, (_, i) => item(`Small post ${i}`, `https://example.com/${i}`)).join(""),
  );
  const items = pick(source({ news: true }), parseFeed(xml), NOW);
  assert.deepEqual(mainNews(items, NOW).map((b) => b.title), ["Airline discloses breach"]);
  assert.ok(!shortlist(items).some((i) => i.title === "Airline discloses breach"));
  const taken = items.map((i) => (i.url.endsWith("/big") ? { ...i, take: "Ours." } : i));
  assert.equal(shortlist(taken).length, 4);
});

test("a source that fails leaves the rest standing, and keeps its last good items", async () => {
  const a = source({ id: "a", name: "A", feed: "https://example.com/a" });
  const b = source({ id: "b", name: "B", feed: "https://example.com/b" });
  const good = async (url: string) => (url.includes("cisa.gov") ? kev : rss(item(`From ${url.slice(-1)}`, `${url}/post`)));
  const bDown = async (url: string) => {
    if (url.endsWith("/b")) throw new Error("HTTP 500");
    return good(url);
  };

  const cold = await collect([a, b], bDown, NOW);
  assert.deepEqual(cold.failed, ["b"]);
  assert.deepEqual(cold.items.map((i) => i.title), ["From a"]);
  assert.equal(cold.exploited.length, 2);

  await collect([a, b], good, NOW);
  const warm = await collect([a, b], bDown, NOW);
  assert.deepEqual(warm.failed, []);
  assert.equal(warm.stale, true);
  assert.deepEqual(warm.items.map((i) => i.title).sort(), ["From a", "From b"]);
});

test("a page that loads but no longer has any items counts as failed", async () => {
  const c = source({ id: "c", feed: "https://example.com/c" });
  const out = await collect([c], async (url) => (url.includes("cisa.gov") ? kev : rss("")), NOW);
  assert.deepEqual(out.failed, ["c"]);
});

test("CERT-In's new year page answers 500 until its first advisory, so last year's list still shows", async () => {
  const certin = source({ id: "certin", home: "https://www.cert-in.org.in/", host: "cert-in.org.in", topic: "india", read: "certin" });
  const list = `<a href="/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2026-0067">(December  21, 2026)<span style="padding-left: 20px">Flaws in Apple Products</span>`;
  const down = (year: string) => async (url: string) => {
    if (url.includes("cisa.gov")) return kev;
    if (url.endsWith(year)) throw new Error("HTTP 500");
    return list;
  };
  const january = Date.parse("2027-01-02T05:00:00Z");

  // Last year's page always exists, so that one failing is real trouble.
  assert.deepEqual((await collect([certin], down("2026"), january)).failed, ["certin"]);

  const out = await collect([certin], down("2027"), january);
  assert.deepEqual(out.failed, []);
  assert.equal(out.stale, false);
  assert.deepEqual(out.items.map((i) => i.title), ["Flaws in Apple Products"]);
});
