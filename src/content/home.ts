// Home page copy (one-stop redesign, 2026-12-24): pain points first, then what we do.
export const hero = {
  title: "One security partner for your whole company.",
  lead: "AI agents try thousands of ways into your company. Our analysts prove which ones are real, and we stay until they are closed.",
  cta: { label: "Talk to us", href: "/contact" },
  more: { label: "See what we do", href: "#what-we-do" },
} as const;

/** What we test, in everyday words. Each opens its service page. */
export const tests = [
  { slug: "web-application", label: "Websites", icon: "globe" },
  { slug: "mobile-application", label: "Mobile apps", icon: "phone" },
  { slug: "internal-network-ad", label: "Office network", icon: "office" },
  { slug: "cloud", label: "Cloud", icon: "cloud" },
  { slug: "external-network", label: "Servers", icon: "server" },
  { slug: "api", label: "APIs", icon: "link" },
  { slug: "ai-llm-mcp", label: "AI assistants", icon: "chat" },
] as const;

// Verizon's yearly study of real break-ins. Every number here is in the 2026 edition.
export const trends = {
  title: "More break-ins start in software, and the fixes are getting slower",
  charts: [
    { claim: "More break-ins now begin with a weak spot in software.", was: 20, now: 31, unit: "%" },
    { claim: "Companies take longer to close the weak spots attackers already use.", was: 32, now: 43, unit: " days" },
    { claim: "Fewer of those weak spots ever get fully closed.", was: 38, now: 26, unit: "%" },
  ],
  source: {
    label: "Verizon 2026 Data Breach Investigations Report",
    url: "https://www.verizon.com/business/resources/reports/dbir/",
  },
} as const;

export const standards = {
  title: "We test against public standards",
  items: [
    "OWASP Top 10",
    "OWASP WSTG",
    "OWASP ASVS",
    "OWASP API Security Top 10",
    "OWASP MASVS",
    "PTES",
    "NIST SP 800-115",
    "MITRE ATT&CK",
    "CIS Benchmarks",
    "CVSS v4.0",
  ],
} as const;

export const pains = {
  title: "Which of these sounds like you?",
  lead: "Six problems we solve. Pick yours.",
} as const;

export const what = {
  title: "Four ways to work with one team",
  lead: "Need one thing tested? Need it all looked after? Start from what you need. Three are available today, and the platform is still being built.",
} as const;

export const method = {
  title: "Most alarms lead nowhere. We follow the one that does.",
  lead: "This is the order we work in today, and what the platform is being built to do by itself.",
} as const;

// How a penetration test works: AI agents for reach, people for judgement.
export const testing = {
  title: "AI agents try every door. People prove which ones open.",
  lead: "Every penetration test we run pairs the two. The agents cover far more ground than a person has time for. Our analysts work out which ways in are real, and what an attacker would reach.",
  cta: { label: "How our AI-powered testing works", href: "/services#how" },
  more: { label: "Read a sample report", href: "/services#reports" },
} as const;

export const closing = {
  title: "Tell us what you are dealing with",
  body: "A few lines is enough. The people who would do the work will reply.",
  cta: { label: "Talk to us", href: "/contact" },
} as const;
