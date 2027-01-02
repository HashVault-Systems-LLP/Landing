// Home page copy (one-stop redesign, 2026-12-24): pain points first, then what we do.
import { offers } from "./offers";
import { centralHref, centralName, productHref, productName } from "./site";

export const hero = {
  title: "One security partner for your whole company.",
  lead: "AI agents try thousands of ways into your company. Our analysts prove which ones are real, and we stay until they are closed.",
  cta: { label: "Talk to us", href: "/contact" },
  more: { label: "See what we do", href: "#what-we-do" },
} as const;

// The train under the promise: our AI agents ride in front and fly ahead, then what we offer today,
// then our two products. Under the bridge hang the things they check.
export const train = {
  label: "What we offer, as a train led by AI agents",
  first: "AI first",
  cars: {
    agents: { name: "AI agents", line: "They go first, on every test", href: "/services" },
    pentest: { name: offers.pentest.name, line: "We break in before attackers do", href: offers.pentest.href },
    managed: { name: offers.managed.name, line: "Your security team, all year", href: offers.managed.href },
    training: { name: "Training", line: "Learn to think like an attacker", href: offers.training.href },
    central: { name: centralName, line: "Watch every problem get closed", href: centralHref },
    continuum: { name: productName, line: "AI that will test while you sleep", href: productHref },
  },
  /** In the order the agents try them. Each opens its service page. */
  things: [
    { id: "website", name: "Website", href: "/services/web-application" },
    { id: "app", name: "Mobile app", href: "/services/mobile-application" },
    { id: "servers", name: "Servers", href: "/services/external-network" },
    { id: "cloud", name: "Cloud", href: "/services/cloud" },
    { id: "ai", name: "Your AI", href: "/services/ai-llm-mcp" },
  ],
  signs: { checking: "Checking", safe: "No way in", open: "Way in", again: "Trying again" },
  /** What the engine's window says, line by line. The times are in lib/train.ts. */
  says: [
    "On the way in",
    "Trying the login page",
    "Taking the app apart",
    "Trying the server’s side door",
    "Found a way in",
    "Looking for open cloud files",
    "Asking your AI for secrets",
    "An analyst is proving it",
    "Handed over to be fixed",
    "Fixed. Trying it again",
    "No way in any more",
  ],
} as const;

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
  lead: "Need one thing tested? Need it all looked after? Start from what you need. Three are available today, and ArxContinuum is still being built.",
} as const;

export const method = {
  title: "Most alarms lead nowhere. We follow the one that does.",
  lead: "This is the order we work in today, and what ArxContinuum is being built to do by itself.",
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
