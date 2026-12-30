// Copy, sources and dates for /threats. The page fills itself from these sources (src/lib/threats.ts);
// our own notes on an item are the small files in src/content/takes.

export type Topic = "ai" | "research" | "india";

export type Source = {
  id: string;
  name: string;
  /** Where a reader finds the source, and the base for its relative links. */
  home: string;
  /** What our server reads. */
  feed: string;
  /** Links to any other site are dropped. */
  host: string;
  topic: Topic;
  /** "feed" is RSS or Atom. The other two have no feed, so their list page is read instead. */
  read: "feed" | "anthropic" | "certin";
  /** Writes news for readers, so its stories can become banners. */
  news?: true;
};

/** CISA's list is public domain (CC0), so its descriptions may be shown. Everyone else's posts get a title and a link only. */
export const kev = {
  id: "cisa",
  name: "CISA",
  home: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
  feed: "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json",
} as const;

// Only sources that check what they publish. Nothing from X, Telegram or forums.
export const sources: readonly Source[] = [
  { id: "anthropic", name: "Anthropic Frontier Red Team", home: "https://www.anthropic.com/research/team/frontier-red-team", feed: "https://www.anthropic.com/research/team/frontier-red-team", host: "anthropic.com", topic: "ai", read: "anthropic", news: true },
  { id: "embrace", name: "Embrace the Red", home: "https://embracethered.com/blog/", feed: "https://embracethered.com/blog/index.xml", host: "embracethered.com", topic: "ai", read: "feed" },
  { id: "willison", name: "Simon Willison", home: "https://simonwillison.net/tags/prompt-injection/", feed: "https://simonwillison.net/tags/prompt-injection.atom", host: "simonwillison.net", topic: "ai", read: "feed" },
  { id: "microsoft", name: "Microsoft Security", home: "https://www.microsoft.com/en-us/security/blog/", feed: "https://www.microsoft.com/en-us/security/blog/feed/", host: "microsoft.com", topic: "research", read: "feed", news: true },
  { id: "sans", name: "SANS Internet Storm Center", home: "https://isc.sans.edu/", feed: "https://isc.sans.edu/rssfeed_full.xml", host: "sans.edu", topic: "research", read: "feed" },
  { id: "portswigger", name: "PortSwigger Research", home: "https://portswigger.net/research", feed: "https://portswigger.net/research/rss", host: "portswigger.net", topic: "research", read: "feed" },
  { id: "projectzero", name: "Google Project Zero", home: "https://projectzero.google/", feed: "https://projectzero.google/feed.xml", host: "projectzero.google", topic: "research", read: "feed" },
  { id: "watchtowr", name: "watchTowr Labs", home: "https://labs.watchtowr.com/", feed: "https://labs.watchtowr.com/rss/", host: "watchtowr.com", topic: "research", read: "feed" },
  { id: "osssec", name: "oss-security, on SecLists", home: "https://seclists.org/oss-sec/", feed: "https://seclists.org/rss/oss-sec.rss", host: "seclists.org", topic: "research", read: "feed" },
  { id: "krebs", name: "Krebs on Security", home: "https://krebsonsecurity.com/", feed: "https://krebsonsecurity.com/feed/", host: "krebsonsecurity.com", topic: "research", read: "feed", news: true },
  { id: "bleeping", name: "BleepingComputer", home: "https://www.bleepingcomputer.com/", feed: "https://www.bleepingcomputer.com/feed/", host: "bleepingcomputer.com", topic: "research", read: "feed", news: true },
  // The year is added when it is read (certInUrls).
  { id: "certin", name: "CERT-In", home: "https://www.cert-in.org.in/", feed: "https://www.cert-in.org.in/s2cMainServlet?pageid=PUBADVLIST02&year=", host: "cert-in.org.in", topic: "india", read: "certin" },
];

export const hero = {
  title: "What attackers are using right now",
  lead: "Every dot is a flaw that CISA, the US cyber agency, has confirmed in real attacks. This week's are in coral.",
} as const;

export type NewsKind = "arrest" | "scam" | "malware" | "breach" | "ai" | "flaw";

/** The banners. Each kind of story has its own drawing (NewsScene.astro). */
export const news = {
  title: "The main news",
  kinds: { arrest: "Police and courts", scam: "Scams", malware: "Malware", breach: "Data breaches", ai: "AI", flaw: "Flaws" } satisfies Record<NewsKind, string>,
} as const;

export const exploited = {
  title: "Exploited right now",
  body: "CISA adds a flaw to this list only when it has evidence of real attacks. If you run one of these, update it before anything else.",
} as const;

export const lists: readonly { topic: Topic; title: string }[] = [
  { topic: "ai", title: "AI and agents" },
  { topic: "research", title: "Research and news" },
  { topic: "india", title: "India, from CERT-In" },
];

export const reading = {
  title: "Worth reading",
  body: "Posts from teams and reporters who check their facts before they publish. Each one opens at its source.",
} as const;

// Dates come from the organiser's own site, never from a listing. Past ones hide themselves.
export const events: readonly { name: string; place: string; when: string; ends: string; href: string }[] = [
  { name: "Nullcon Goa", place: "Goa, India", when: "26 to 28 February 2027", ends: "2027-02-28", href: "https://nullcon.net/event/nullcon-goa-2027/" },
  { name: "Black Hat Asia", place: "Singapore", when: "28 February to 3 March 2027", ends: "2027-03-03", href: "https://www.blackhat.com/upcoming.html" },
  { name: "Black Hat USA", place: "Las Vegas", when: "31 July to 5 August 2027", ends: "2027-08-05", href: "https://www.blackhat.com/upcoming.html" },
];

export const people = {
  title: "Meet the people behind the posts",
  body: "Much of what matters gets said in a hallway or a chat before it gets written down. Our Discord is open to anyone learning or working in security.",
} as const;

export const nextStep = {
  title: "Is one of these yours?",
  body: "Our analysts can check whether an attacker could really use it on your systems, and show you what to fix first.",
  cta: { label: "Scope an external test", href: "/services/external-network" },
} as const;
