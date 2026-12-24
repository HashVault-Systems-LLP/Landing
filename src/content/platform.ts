// The platform, as the pitch of 2026-12-16 (v4) tells it. The platform is in development: every capability is
// "is being built to" or "will", never "does". The worked example is illustrative and says so.

export const sources = {
  hadrian: {
    publisher: "Hadrian",
    title: "2026 Offensive Security Benchmark Report",
    url: "https://hadrian.io/resources/2026-offensive-security-benchmark-report",
  },
  axonius: {
    publisher: "Axonius and Ponemon Institute",
    title: "2026 Actionability Report",
    url: "https://www.axonius.com/resources/analyst-report/the-actionability-report-axonius-ponemon-institute",
  },
} as const;

export const hero = {
  category: "The HashVault platform is AI-first exposure management, in development now.",
  body: "It is being built to find everything you run, prove which exposures an attacker could really use, name the team that owns each one, and keep checking until the fix holds.",
  field: {
    total: 213,
    note: "1 in 213 scanner findings is exploitable.",
    source: sources.hadrian,
  },
} as const;

// The ticket that bounces (an example).
export const bounce = {
  title: "Then it gets passed around",
  hops: [
    { who: "Platform team", says: "“Not ours”" },
    { who: "Payments team", says: "“Ask Platform”" },
    { who: "A contractor", says: "Left in March" },
  ],
  end: "The ticket bounces. The exposure stays open.",
  stat: { value: "51%", claim: "of organisations assign an owner to new exposures.", source: sources.axonius },
} as const;

// One problem, from found to closed, in plain words. Illustrative.
export const example = {
  title: "One open door,",
  soft: "from found to locked",
  lead: "Here is how the platform is being designed to handle a single problem, step by step.",
  disclaimer: "An example of how the product will work. Not a real company or a customer result.",
  steps: [
    {
      id: "found",
      name: "Found",
      title: "An old test site nobody listed",
      body: "The platform looks through everything the company runs. It finds a forgotten test site that is still online, with customer details inside.",
    },
    {
      id: "proven",
      name: "Proven",
      title: "Anyone could walk in",
      body: "It tries the door the way an attacker would. No login is needed, and a customer record comes back. It stops at one and hides the personal details.",
    },
    {
      id: "owned",
      name: "Owned",
      title: "It belongs to the Payments team",
      body: "The clues all point to one team, so the problem goes straight to them and not to a shared inbox.",
    },
    {
      id: "fixed",
      name: "Fixed",
      title: "They're told exactly what to change",
      body: "Not “Improve security”. The team gets the one change to make, written for the tools they already use.",
    },
    {
      id: "closed",
      name: "Re-checked",
      title: "Closed only when the door is locked",
      body: "The platform tries the door again. The first time it still opens, so it goes back to the team. The second time it's locked. Now it closes.",
    },
  ],
} as const;

export const audience = {
  title: "Who it is for",
  lead: "Any company that runs software and holds data other people care about. Three kinds feel it most.",
  items: [
    { name: "Software and SaaS", body: "You ship every week, and test copies of your product stay online long after everyone has forgotten them." },
    { name: "Hosting and cloud", body: "Your customers run on your machines, so one forgotten server becomes everyone's problem." },
    { name: "Payments and fintech", body: "You hold data that must not leak, and auditors who want to see proof." },
  ],
} as const;

export const status = {
  title: "The platform is in development",
  body: "We are choosing a small number of design partners to shape the first version: software, cloud and fintech companies with real exposures to close.",
  cta: { label: "Become a design partner", href: "/platform/design-partners" },
} as const;

export const pentest = {
  title: "Need a test now?",
  body: "Penetration testing is available today. AI agents and our analysts test the systems you choose, and prove every finding.",
  cta: { label: "See penetration testing", href: "/services" },
} as const;

// ---------------------------------------------------------------------------
// /platform: the same story, in depth.

export const platformHero = {
  title: "The HashVault platform",
  line: "Find the doors you left open, and get them locked.",
  body: "An AI-first platform, being built to find everything your company runs, prove what an attacker could get into, name the team that owns it, and keep checking until it's fixed.",
  status: "In development. Design partners wanted.",
} as const;

export const integrations = [
  { group: "Where it reads from", items: ["AWS", "GitHub", "DNS"] },
  { group: "Where fixes go", items: ["Jira", "Linear", "Slack", "Microsoft Teams"] },
  { group: "Where evidence goes", items: ["Sprinto", "Scrut", "Vanta", "Drata"] },
  { group: "Everything else", items: ["Webhooks", "REST API", "CSV and JSON exports"] },
] as const;

export const comparison = {
  title: "Where the platform fits",
  lead: "Each of these does part of the job. The platform is being built to run the whole loop, continuously. The last column is planned, not available yet.",
  columns: ["Vulnerability scanner", "Attack surface management", "Annual pentest", "HashVault platform (planned)"],
  rows: [
    { label: "Starts from what you run inside", cells: ["Scans what you list", "No, outside only", "Within the agreed scope", "Yes: cloud, code and DNS"] },
    { label: "Proves what is exploitable", cells: ["Flags versions", "Flags versions", "Yes, at one point in time", "Yes, safely and continuously"] },
    { label: "Names the owning team", cells: ["No", "Sometimes", "No", "Yes, with a confidence score"] },
    { label: "Writes the fix for your stack", cells: ["Generic advice", "Generic advice", "Recommendations", "Yes"] },
    { label: "Re-checks before closing", cells: ["On the next scan", "On the next scan", "In the retest window", "Yes, until it holds"] },
  ],
} as const;
