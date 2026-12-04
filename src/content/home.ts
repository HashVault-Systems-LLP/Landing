// Home page copy. The chain and the specimen finding come from our sample web application
// report (fictional client "Zentrova", .example domains), and the page says so next to each.
// The case path is a real engagement with every identifying detail removed. Cited numbers
// live in evidence.ts. Same rule as everywhere: only claims we can back up.

export const hero = {
  badge: "Penetration testing · AI security · Bengaluru",
  title: "Find the way in before attackers do.",
  body: "HashVault tests your web apps, APIs, mobile apps, networks, cloud and AI systems the way a real attacker would. Every finding comes with proof, the business impact and a fix your team can verify.",
  primary: { label: "Request a quote", href: "#contact" },
  secondary: { label: "See a sample report", href: "/services/web-application#sample-report" },
  facts: ["Fixed quote before work starts", "Every finding verified by hand", "Free retest within 90 days"],
} as const;

export type ChainActor = "agent" | "human" | "chain";
export type Severity = "critical" | "high" | "medium" | "low";

// The engagement, row by row: agents raise leads, an analyst proves them, the chain is the verdict.
export const chain = {
  header: "zentrova shop · web + api · sample engagement",
  rows: [
    { actor: "agent", text: "Mapped endpoints, roles and parameters", state: "lead" },
    { actor: "agent", text: "/auth/otp/verify: no attempt limit observed", state: "lead" },
    { actor: "agent", text: "/v2/orders/{id}/invoice: IDs look sequential", state: "lead" },
    { actor: "human", text: "Login reveals which numbers are registered", state: "reproduced", sev: "low", cvss: "2.7" },
    { actor: "human", text: "All 10,000 OTPs tried in about six minutes", state: "reproduced", sev: "critical", cvss: "9.3" },
    { actor: "human", text: "Another customer’s invoice, HTTP 200", state: "reproduced", sev: "high", cvss: "7.1" },
    { actor: "chain", text: "Anonymous visitor → any customer’s personal data", state: "proven" },
  ],
  caption: "From our sample web application report. Zentrova is a fictional client.",
} as const satisfies {
  header: string;
  rows: readonly { actor: ChainActor; text: string; state: string; sev?: Severity; cvss?: string }[];
  caption: string;
};

// The hero's attack graph: the same sample engagement as `chain`, drawn as the path an
// attacker walks. Each step's evidence line comes from the sample report (`specimen` for the
// invoice). x/y are node centres on a 560×250 stage.
export const attackGraph = {
  header: "zentrova shop · attack path",
  nodes: [
    { id: "visitor", title: "Internet", path: "anonymous visitor", x: 80, y: 52 },
    {
      id: "login",
      title: "Login",
      path: "/auth/login",
      x: 280,
      y: 52,
      sev: "low",
      cvss: "2.7",
      request: "POST /auth/login",
      result: "Different reply for registered numbers",
    },
    {
      id: "otp",
      title: "OTP verify",
      path: "/auth/otp/verify",
      x: 480,
      y: 52,
      sev: "critical",
      cvss: "9.3",
      request: "POST /auth/otp/verify ×10,000",
      result: "Every code tried in about six minutes, no lockout",
    },
    {
      id: "invoice",
      title: "Invoice API",
      path: "/v2/orders/{id}",
      x: 420,
      y: 192,
      sev: "high",
      cvss: "7.1",
      request: "GET /v2/orders/100482/invoice",
      result: "200 OK · invoice of customer 50211, token of 50388",
    },
    {
      id: "pii",
      title: "Customer data",
      path: "any customer",
      x: 150,
      y: 192,
      request: "Chain proven",
      result: "Anonymous visitor → any customer’s personal data",
    },
  ],
  caption: "From our sample web application report. Zentrova is a fictional client.",
} as const satisfies {
  header: string;
  nodes: readonly { id: string; title: string; path: string; x: number; y: number; sev?: Severity; cvss?: string; request?: string; result?: string }[];
  caption: string;
};

export const threat = {
  kicker: "The risk",
  title: "A breach in India has never cost more.",
  body: "Attackers increasingly get in through flaws in the software you run, and Indian law now sets deadlines and penalties for what happens next. Each figure links to its source.",
} as const;

export const offer = {
  kicker: "What we do",
  title: "Security testing for everything you put online",
  body: "Each test is scoped to your systems, quoted before we start and reported with evidence. Prices are starting points; your quote is fixed after a short scoping call.",
  asm: {
    title: "HashVault ASM",
    body: "Continuous attack surface monitoring that finds what changes between tests and re-proves it. Pilots from mid-2027.",
    note: "In development",
  },
} as const;

// The innovation: from scanner output to verified attack paths, and later, continuously.
export const approach = {
  kicker: "Our approach",
  title: "From scanner output to verified attack paths",
  body: "Most security testing stops at a scanner’s list: version guesses and false alarms for your team to sort out. We use automation for coverage, then analyse and verify. Every issue is reproduced, tied to how an attacker would use it, and retested after you fix it.",
  compare: {
    scanner: {
      label: "A typical scanner report",
      points: [
        "Flags versions and banners that might be vulnerable",
        "Lists issues one at a time",
        "Leaves false positives for your team to triage",
        "Goes out of date with your next release",
      ],
    },
    hashvault: {
      label: "A HashVault engagement",
      points: [
        "Reproduces each issue, with the request and response that prove it",
        "Shows how issues chain into an attack path",
        "Removes false positives before you see the report",
        "Retests your fixes free within 90 days",
      ],
    },
  },
  steps: [
    { title: "Discover", body: "Map what you expose: domains, hosts, services, APIs and AI endpoints.", live: true },
    { title: "Analyse", body: "Work out which exposures matter and how an attacker would combine them.", live: true },
    { title: "Verify", body: "Prove each finding safely, with evidence, then retest the fix.", live: true },
    { title: "Monitor", body: "Watch your surface continuously and re-prove what changes.", live: false },
  ],
  liveLabel: "Available now",
  nextLabel: "HashVault ASM, in development",
  cta: { label: "How HashVault ASM will work", href: "/products/asm" },
} as const;

// A real external engagement, anonymised: no client name, sector, location, dates or stack.
export const casePath = {
  kicker: "From a real engagement",
  title: "No account. No documents. Two days to the production server.",
  body: "An external test that started with nothing but a public web address. Client details are withheld; the path is as we found and reported it.",
  steps: [
    { label: "Public web address", body: "The only starting point: a URL anyone could visit." },
    { label: "Exposed log file", body: "A log file left on the server leaked internal paths and parameter names." },
    { label: "Hidden endpoints", body: "The site’s own JavaScript revealed endpoints that weren’t linked anywhere." },
    { label: "Unauthenticated upload", body: "One of them accepted file uploads without a login, executable files included." },
    { label: "Code execution", body: "The uploaded file ran on the production server." },
  ],
  aside: "Separately, changing a tenant ID in a request exposed other customers’ data.",
  lesson: "Each step looks minor on its own, and scanners report them separately, if at all. Chained together, they hand an attacker the server. Finding the chain is the job.",
} as const;

export const ai = {
  kicker: "AI security",
  title: "AI is your newest attack surface.",
  body: "Chatbots, copilots, agents and MCP servers take instructions from users, documents and web pages, and many can act on your systems. That makes them a new way in. When an AI system goes wrong, it’s a security team that has to respond. We test yours before an attacker does.",
  risks: [
    { title: "Prompt injection", body: "Hidden instructions in a message, file or web page make the model ignore its rules." },
    { title: "Over-powered agents", body: "Tools and integrations let an agent read, change or send more than it should." },
    { title: "Leaky retrieval", body: "RAG pipelines surface documents a user was never meant to see." },
    { title: "Exposed MCP servers", body: "Tool servers reachable from the internet, often without authentication." },
  ],
  cta: { label: "AI, LLM & MCP testing", href: "/services/ai-llm-mcp" },
} as const;

// One finding, laid out the way it appears in a report.
export const specimen = {
  kicker: "What you receive",
  title: "Each finding comes with proof and a fix.",
  body: "Every issue in the report carries its CVSS v4.0 score and vector, the exact requests that prove it, the business impact in plain words, and a test your developers can run to confirm the fix.",
  points: [
    "Reproduction steps anyone on your team can follow",
    "Evidence captured during testing, redacted where it touches real data",
    "Fix guidance written for your stack, plus how to verify it",
  ],
  cta: { label: "Get the full sample report", href: "/services/web-application#sample-report" },
  finding: {
    id: "Finding 04",
    title: "Broken object-level authorisation in order invoice API",
    severity: "high" as Severity,
    cvss: "7.1",
    vector: "CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N",
    target: "GET /v2/orders/{order_id}/invoice",
    description:
      "The invoice endpoint returns the invoice for any order ID supplied, without checking that the order belongs to the logged-in customer. Order IDs are sequential, so any registered customer can download every other customer’s invoices.",
    impact: "Full names, delivery addresses, phone numbers and the last four card digits for every order: about 1.2 million invoices at the time of testing.",
    request: ["GET /v2/orders/100482/invoice HTTP/1.1", "Host: api.zentrova.example", "Authorization: Bearer eyJhbGciOi…[TEST ACCOUNT 2]"],
    response: ["HTTP/1.1 200 OK", "{", '  "order_id": 100482,', '  "customer": "HV Tester One",', '  "customer_id": 50211,', '  "card_last4": "4242"', "}"],
    note: "The token belongs to customer 50388. The invoice belongs to customer 50211.",
    fix: "Check on the server that the requested order belongs to the authenticated customer before returning any data. Apply the same ownership check to every endpoint that takes an object ID.",
    verify: "Repeat the request with test account 2’s token. It should return HTTP 403 or 404.",
  },
} as const;

// Commitments that hold for every engagement, whatever its size.
export const why = {
  kicker: "Why HashVault",
  title: "What you can hold us to",
  body: "These apply to every engagement, whatever its size.",
  points: [
    {
      title: "Every finding is proven",
      body: "Each issue comes with the request and response that demonstrate it. No unverified scanner output reaches your report.",
    },
    {
      title: "Built for modern systems",
      body: "We focus where attackers do now: APIs, cloud accounts, mobile apps, and AI features and agents.",
    },
    {
      title: "Reports that stand up to scrutiny",
      body: "CVSS v4.0 scores, evidence, fix guidance and a retest report, ready to share with auditors and customers.",
    },
    {
      title: "Safe and authorised",
      body: "An NDA, written authorisation and agreed rules of engagement before testing. Test data is destroyed afterwards, with a certificate.",
    },
    {
      title: "Critical issues the same day",
      body: "When we confirm a critical issue, you hear about it that day, not in the final report.",
    },
    {
      title: "A fixed quote first",
      body: "You get the price and timeline in writing before testing begins. No day-rate meter.",
    },
  ],
} as const;

export const engagement = {
  kicker: "How an engagement runs",
  title: "Five steps, from scope to closure",
  body: "A fixed quote before any work starts, written authorisation before anything runs, and a retest once you’ve fixed what we found.",
} as const;

export const contact = {
  title: "Tell us what you’d like tested",
  body: "Our team replies within one business day to talk through scope. Then you get a fixed quote and a timeline.",
} as const;
