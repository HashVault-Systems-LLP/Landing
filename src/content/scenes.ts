// Plain-language versions of the seven sample-report findings, told by the pictures in scenes/.
// Written for readers with no technical background. Same findings as the
// sample reports; the organisation and data are fictitious and every use says so.
export type Finding = { slug: string; before: string; after: string };

export const findings: readonly Finding[] = [
  {
    slug: "web-application",
    before: "An attacker could type a trick into the shop's search box and read the whole customer list.",
    after: "The search box accepts only real searches. The same trick gets nothing.",
  },
  {
    slug: "api",
    before: "Any seller could ask the system to hand over the keys to its own storage, orders and payouts included.",
    after: "The system refuses requests that point back at itself. The keys stay inside.",
  },
  {
    slug: "mobile-application",
    before: "A secret payment key was left inside the phone app. Anyone who downloaded it could issue refunds.",
    after: "The old key is cancelled, and the new one never leaves the company's own systems.",
  },
  {
    slug: "external-network",
    before: "The server that builds the shop was open to the internet with no login. An attacker could change the shop itself.",
    after: "The server is off the internet, and staff have to sign in to reach it.",
  },
  {
    slug: "internal-network-ad",
    before: "One weak password let any staff login take control of the whole company network in under an hour.",
    after: "The password is long and random, and that account no longer holds the master key.",
  },
  {
    slug: "cloud",
    before: "A cloud folder was left public. Anyone could download the customer records inside, no login needed.",
    after: "The folder is private, and old copies are deleted once they have been used.",
  },
  {
    slug: "ai-llm-mcp",
    before: "Anyone could tell the company's AI assistant to refund any order, without logging in.",
    after: "The assistant asks who you are first, and acts only on your own orders.",
  },
];

export const findingFor = (slug: string) => findings.find((f) => f.slug === slug) ?? findings[0];

/** One line under each pain-point picture. */
export const painCaptions: Record<string, string> = {
  "proof-for-customers": "We test, you fix, we check again. Then you have a report to hand over.",
  "unknown-exposure": "You know about some of what you run. We look for the things nobody remembers.",
  "alerts-to-fixes": "Out of 213 alerts, one is a real way in. That is the one to fix.",
  "team-skills": "Your engineers learn to spot the bug themselves, by hunting real ones.",
};
