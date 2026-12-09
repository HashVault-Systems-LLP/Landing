// HashVault CTEM copy. The CTEM framing (Scope → Discover → Prioritise → Validate → Mobilise,
// owners named) comes from the pre-seed deck (Dec 2026); the engine details come from the
// Project A2 SRS (v0.1, Nov 2026). The product is in development, so features are described
// as what we're building, with honest status.

export const hero = {
  badge: "Coming soon · design-partner pilots from mid-2027",
  title: "Threat exposure management that proves what it finds",
  body: "We're building HashVault CTEM to run the whole exposure loop: confirm what's yours, discover everything you expose to the internet (the AI included), rank it by proven risk, safely validate what's exploitable and route each fix to the team that owns it, with evidence an auditor can sample.",
  primaryCta: "Get early access",
  secondaryCta: "See how it will work",
  facts: [
    "All 65,535 TCP ports",
    "IPv4 and IPv6",
    "India-hosted by default",
    "Never exploits, never downloads data",
  ],
} as const;

export type Severity = "critical" | "review";

// Globe markers: illustrative servers and what the scan found on them. Addresses come from
// the documentation ranges (RFC 5737), so none of them are real hosts.
export const servers: readonly {
  city: string;
  lat: number;
  lng: number;
  host: string;
  finding: string;
  severity: Severity;
}[] = [
  {
    city: "Mumbai",
    lat: 19.08,
    lng: 72.88,
    host: "203.0.113.24",
    finding: "FortiOS SSL-VPN · KEV",
    severity: "critical",
  },
  {
    city: "Bengaluru",
    lat: 12.97,
    lng: 77.59,
    host: "203.0.113.80",
    finding: "Ollama :11434 · no auth",
    severity: "critical",
  },
  {
    city: "Singapore",
    lat: 1.35,
    lng: 103.82,
    host: "198.51.100.17",
    finding: "MCP server · tools listed",
    severity: "review",
  },
  {
    city: "Frankfurt",
    lat: 50.11,
    lng: 8.68,
    host: "198.51.100.140",
    finding: "Elasticsearch :9200 open",
    severity: "critical",
  },
  {
    city: "London",
    lat: 51.51,
    lng: -0.13,
    host: "198.51.100.9",
    finding: "Admin panel exposed",
    severity: "review",
  },
  {
    city: "N. Virginia",
    lat: 38.9,
    lng: -77.04,
    host: "192.0.2.44",
    finding: "Dangling CNAME → S3",
    severity: "review",
  },
  {
    city: "São Paulo",
    lat: -23.55,
    lng: -46.63,
    host: "192.0.2.61",
    finding: "RDP :3389 exposed",
    severity: "review",
  },
  {
    city: "Tokyo",
    lat: 35.68,
    lng: 139.69,
    host: "203.0.113.150",
    finding: "Ivanti Connect Secure · KEV",
    severity: "critical",
  },
  {
    city: "Sydney",
    lat: -33.87,
    lng: 151.21,
    host: "192.0.2.200",
    finding: "Jenkins :8080 · no auth",
    severity: "critical",
  },
];

export const problem = {
  kicker: "Why CTEM, not another ASM",
  title:
    "Most attack surface tools hand you a list. Then the real work starts.",
  // The same three problems we solve by hand today, at /solve/*. CTEM is the continuous
  // version of this work, not a different problem.
  points: [
    {
      title: "Unseen: AI in the blind spot",
      body: "Ollama servers, agent builders and MCP endpoints go live on odd ports behind reverse proxies, and most scanners never look.",
      href: "/solve/ai-exposure",
    },
    {
      title: "Unproven: inventories without proof",
      body: "Banner-based alerts flag versions, not exploitability. Teams spend their week confirming what the tool only suspected.",
      href: "/solve/exploitability",
    },
    {
      title: "Unfixed: findings that never close",
      body: "Nobody knows which team launched the system, so the alert sits in a queue, and when a fix does land someone re-checks it by hand before the ticket can close.",
      href: "/solve/remediation",
    },
  ],
  note: "We solve all three by hand today, in every engagement.",
  cta: { label: "What we solve", href: "/#problems" },
} as const;

export const ctem = {
  explainer:
    "CTEM (continuous threat exposure management) is Gartner's five-stage framework for running an exposure programme.",
  asmLabel: "Traditional ASM stops here",
  ourLabel: "HashVault CTEM runs all five stages, continuously",
} as const;

// The CTEM loop: scope → discover → prioritise → validate → mobilise.
export const spine = [
  {
    id: "scope",
    step: "01",
    title: "Scope",
    lead: "Start from what's yours",
    body: "Start from a legal name and root domains. We expand through certificate transparency, DNS, RDAP and BGP, and show you why each asset is yours before anything active runs.",
    points: [
      "Attribution with provenance for every asset",
      "Append-only observations with last-verified times",
      "You confirm and sign the scope; nothing active runs before that",
    ],
  },
  {
    id: "discover",
    step: "02",
    title: "Discover",
    lead: "Map every internet-facing asset, AI included",
    body: "Every confirmed range is swept across all ports, and every service fingerprinted, with edge devices and AI infrastructure first. A coverage ledger records exactly what was probed, and when.",
    points: [
      "All 65,535 TCP ports, IPv4 and IPv6",
      "Fingerprints for VPNs, firewalls, model servers and MCP endpoints",
      "A coverage ledger: targets × ports × hostnames, gaps flagged",
    ],
  },
  {
    id: "prioritise",
    step: "03",
    title: "Prioritise",
    lead: "Rank by proven risk, not raw severity",
    body: "Exposures are ranked by what has been proven and by known-exploited versions, not by a scanner's severity score. Search every asset and finding, and save a query to turn it into an alert.",
    points: [
      "Versions on CISA's Known Exploited Vulnerabilities list come first",
      "Proven exposures above inferred ones",
      "Saved queries become alerts when something new matches",
    ],
  },
  {
    id: "validate",
    step: "04",
    title: "Validate",
    lead: "Safe proof that an attacker could get in",
    body: "Deterministic, safety-classed chain checks confirm which exposures are actually exploitable, without ever causing damage. Every finding carries a confirmation level and an evidence pack.",
    points: [
      "Confirmation levels: inferred, verified-safe, proven",
      "Same input and check version, same verdict",
      "Nothing above the safety class your signed scope allows",
    ],
  },
  {
    id: "mobilise",
    step: "05",
    title: "Mobilise",
    lead: "Route each finding to its owner",
    body: "Each finding is traced back to the team that launched the system and sent where they work. When they fix it, a re-test proves the exposure is closed and the closure becomes audit evidence.",
    points: [
      "The owning team named on every finding",
      "Tickets and alerts in Jira, Linear, Slack or Microsoft Teams",
      "One-click re-test produces closure evidence",
    ],
  },
] as const;

export const pipeline = [
  { name: "Seeds", detail: "Legal name, root domains, ASNs" },
  { name: "Attribution", detail: "CT, DNS, RDAP, BGP, with provenance" },
  { name: "Discovery", detail: "SYN + connect scan, 65,535 ports" },
  { name: "Fingerprint", detail: "Service, TLS, HTTP, edge, AI" },
  { name: "Chain checks", detail: "Deterministic, safety-classed" },
  { name: "Evidence", detail: "Content-addressed, hash-chained" },
  { name: "Attestation", detail: "PDF + signed JSON, GRC push" },
] as const;

export type ChainStatus = "launch" | "next";

// Chain catalogue from the SRS. `launch` is the first release (P0), `next` follows (P1).
export const chains: readonly {
  id: string;
  title: string;
  steps: readonly string[];
  safety: string;
  status: ChainStatus;
}[] = [
  {
    id: "C1",
    title: "Edge device with a KEV",
    steps: [
      "Fingerprint VPN or firewall",
      "Version or behaviour check for a KEV CVE",
      "Compromise-indicator check",
    ],
    safety: "S2",
    status: "launch",
  },
  {
    id: "C2",
    title: "Exposed AI and MCP",
    steps: [
      "Find the AI endpoint",
      "Unauthenticated model or tool listing",
      "Classify capabilities and auth state",
    ],
    safety: "S2",
    status: "launch",
  },
  {
    id: "C3",
    title: "Dangling DNS",
    steps: [
      "CNAME to an unclaimed resource",
      "Claimability check",
      "Cookie-scope analysis",
    ],
    safety: "S2",
    status: "launch",
  },
  {
    id: "C4",
    title: "Leaked secret to cloud",
    steps: [
      "Secret in JS, source maps, .env or .git",
      "Read-only identity call",
      "List permissions, never use them",
    ],
    safety: "S3",
    status: "next",
  },
  {
    id: "C5",
    title: "Exposed data store",
    steps: [
      "Open bucket, Elasticsearch, MongoDB or Redis",
      "Metadata and counts only",
    ],
    safety: "S2",
    status: "next",
  },
  {
    id: "C6",
    title: "Admin panel with default credentials",
    steps: [
      "Find the management UI",
      "Opt-in vendor-default attempt, capped tries",
    ],
    safety: "S3",
    status: "next",
  },
  {
    id: "C7",
    title: "CDN or WAF bypass",
    steps: ["Find the origin IP", "A direct request returns the same app"],
    safety: "S2",
    status: "next",
  },
];

export const safetyClasses = [
  {
    id: "S0",
    name: "Passive",
    examples: "CT, DNS, RDAP, ASN, third-party datasets",
    rule: "Always on for candidate assets",
  },
  {
    id: "S1",
    name: "Discovery",
    examples: "SYN or connect scan, banner grab",
    rule: "After you confirm scope",
  },
  {
    id: "S2",
    name: "Non-destructive probe",
    examples: "HTTP GET of known paths, TLS handshake, MCP tools/list",
    rule: "After you confirm scope",
  },
  {
    id: "S3",
    name: "Opt-in authenticated",
    examples: "Capped vendor-default credentials, read-only cloud whoami",
    rule: "Off unless you opt in",
  },
  {
    id: "S4",
    name: "Never",
    examples: "Exploitation, data download, MCP tools/call, state change",
    rule: "Blocked in code",
  },
] as const;

export const safeguards = [
  {
    title: "Signed scope",
    body: "Active checks only run against assets covered by a scope you sign, with a time window and allowed classes.",
  },
  {
    title: "Kill switch",
    body: "A global and per-tenant switch stops all active work within 30 seconds.",
  },
  {
    title: "Published scanners",
    body: "Our scanner IPs carry reverse DNS and a page explaining the scanning, with an opt-out.",
  },
  {
    title: "India by default",
    body: "Evidence is stored in India by default, capped and redacted, in line with the DPDP Act.",
  },
] as const;

export const audiences = [
  {
    title: "Startups facing an audit",
    body: "A SOC 2 or ISO 27001 evidence pack, quick wins and low noise, without hiring a security team first.",
  },
  {
    title: "MSSPs",
    body: "Multi-tenant views, bulk scope import, white-label reports and flat per-tenant pricing.",
  },
  {
    title: "Auditors",
    body: "A coverage attestation you can sample, closure proof for every fix, and exports in the format you need.",
  },
  {
    title: "AI-native companies",
    body: "Model servers, agent builders and MCP endpoints found on any port, safely proven and traced to the team that launched them.",
  },
  {
    title: "SaaS companies",
    body: "Every release changes what you expose. Re-proof between pentests, and evidence for the security reviews your enterprise customers send.",
  },
  {
    title: "Fintech and regulated finance",
    body: "Evidence your auditors can sample, stored in India by default, from checks that never exploit and never download data.",
  },
] as const;

export const integrations = [
  "Sprinto",
  "Scrut",
  "Vanta",
  "Drata",
  "Slack",
  "Microsoft Teams",
  "Jira",
  "Linear",
  "Webhooks",
  "REST API",
  "MCP server",
  "CSV / JSON / Parquet",
] as const;

export const roadmap = [
  {
    when: "Jan – Jun 2027",
    title: "Exposure proof pack",
    body: "Discovery, attribution, edge and AI fingerprints, chains C1–C3, evidence and the first attestation.",
    milestone: "Design-partner pilots",
  },
  {
    when: "Jul – Dec 2027",
    title: "Trust and breadth",
    body: "Chains C4–C7, secret detection, A2QL search, saved-query alerts, time travel and self-serve plans.",
  },
  {
    when: "Sep 2027 – Jun 2028",
    title: "Attest and channel",
    body: "MSSP multi-tenancy and white-label, Sprinto and Scrut connectors, control mappings, auditor exports.",
  },
  {
    when: "2028",
    title: "Interfaces",
    body: "Natural language to editable queries, a read-only MCP server and chain exports to graph platforms.",
  },
] as const;

export const faq = [
  {
    q: "Is it available today?",
    a: "Not yet. HashVault CTEM is in development, with design-partner pilots planned from mid-2027. Show interest and we'll reach out as pilot slots open.",
  },
  {
    q: "What is CTEM, and how is it different from ASM?",
    a: "CTEM (continuous threat exposure management) is Gartner's five-stage framework: scope, discover, prioritise, validate and mobilise. Attack surface management covers discovery: it tells you what's exposed. HashVault CTEM runs all five stages, so each exposure is also ranked, safely proven, routed to the team that owns it and re-tested once fixed.",
  },
  {
    q: "Will scanning damage our systems?",
    a: "No. Every check carries a safety class, and anything destructive (exploitation, data download, state changes, MCP tools/call) is blocked in code, not by a setting. Active checks only run against scope you sign.",
  },
  {
    q: "What do you need from us to start?",
    a: "Your legal entity name and root domains. We expand from there, show you why we think each asset is yours, and you confirm the scope before anything active runs.",
  },
  {
    q: "Where is our data stored?",
    a: "In India by default, and configurable per tenant. Evidence is capped and redacted: secrets keep only a prefix, a suffix and a hash.",
  },
  {
    q: "How will it be priced?",
    a: "Never per discovered asset. Plans will be based on confirmed scope size and how often it's swept. Design partners get preferential terms.",
  },
  {
    q: "Does it make us compliant?",
    a: "No tool can. It produces evidence for specific controls (for example ISO 27001 A.8.8 or SOC 2 CC7.1) that your auditor can sample.",
  },
] as const;

export const earlyAccess = {
  title: "Help shape HashVault CTEM",
  body: "We're looking for a small number of design partners: AI-native, SaaS and fintech companies, startups heading into an audit, MSSPs and auditors. Tell us a little about you and we'll be in touch as pilot slots open.",
  perks: [
    "Pilot access from mid-2027",
    "A direct line to the team building it",
    "A say in which chains we build first",
    "Preferential terms as a design partner",
  ],
  roles: [
    "Startup (CTO or first security hire)",
    "Security or IT team",
    "MSSP",
    "Auditor",
    "AI-native company",
    "SaaS company",
    "Fintech or regulated finance",
    "Other",
  ],
} as const;
