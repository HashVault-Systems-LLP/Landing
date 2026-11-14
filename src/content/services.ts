// Services copy. Standards are public methodologies we align testing to; claims about
// clients, certifications or empanelment belong here only once they can be backed up.

export const hero = {
  badge: "AI-powered · practitioner-verified",
  title: "Pay in full only if we find something critical",
  body: "AI-powered penetration testing across your web apps, APIs, networks, cloud, mobile apps and AI systems. If we don't find a critical issue, you don't pay the full fee. Our agents cover the ground at machine speed, and our practitioners verify every finding by hand.",
  primaryCta: "Request a scope",
  secondaryCta: "Browse services",
} as const;

export type Service = {
  id: string;
  name: string;
  short: string;
  summary: string;
  tests: readonly string[];
  standards: readonly string[];
};

export const services: readonly Service[] = [
  {
    id: "web",
    name: "Web application VAPT",
    short: "Web apps",
    summary:
      "Authenticated and unauthenticated testing of your web applications, from the login page to the business logic only a person would think to abuse.",
    tests: [
      "Authentication, sessions and access control, including IDOR",
      "Injection: SQL, command, template and XSS",
      "Business logic flaws and workflow bypasses",
      "File upload, SSRF and deserialisation",
      "Security headers, CORS and client-side storage",
    ],
    standards: ["OWASP Top 10", "OWASP WSTG", "OWASP ASVS", "CVSS"],
  },
  {
    id: "api",
    name: "API VAPT",
    short: "APIs",
    summary:
      "REST and GraphQL APIs tested the way attackers use them: object by object, role by role, with the documentation and without it.",
    tests: [
      "Broken object and function-level authorisation",
      "Authentication, token handling and JWT flaws",
      "Mass assignment and excessive data exposure",
      "Rate limiting and resource consumption",
      "GraphQL introspection, batching and depth abuse",
    ],
    standards: ["OWASP API Security Top 10", "OWASP ASVS", "CVSS"],
  },
  {
    id: "network",
    name: "Network VAPT",
    short: "Networks",
    summary:
      "External and internal infrastructure testing: what's reachable from the internet, and how far an attacker gets once inside.",
    tests: [
      "External perimeter: exposed services, VPNs and edge devices",
      "Internal segmentation and lateral movement paths",
      "Active Directory misconfigurations",
      "Weak protocols, default credentials and patch gaps",
      "Firewall and VPN configuration review",
    ],
    standards: ["PTES", "NIST SP 800-115", "CIS Controls", "CVSS"],
  },
  {
    id: "cloud",
    name: "Cloud security posture (CSPM)",
    short: "Cloud",
    summary:
      "A configuration review of your AWS, Azure or GCP accounts against established benchmarks, plus the attack paths those misconfigurations open up.",
    tests: [
      "IAM: over-privileged roles, unused keys and missing MFA",
      "Public storage, snapshots and databases",
      "Network exposure: security groups and open management ports",
      "Logging, monitoring and encryption coverage",
      "Privilege escalation paths between services",
    ],
    standards: ["CIS Benchmarks", "AWS Well-Architected", "CSA CCM"],
  },
  {
    id: "mobile",
    name: "Mobile application VAPT",
    short: "Mobile apps",
    summary:
      "Android and iOS apps tested on device: what the app stores, what it sends, and what its backend trusts it to do.",
    tests: [
      "Insecure local storage and hard-coded secrets",
      "Certificate pinning and transport security",
      "Root and jailbreak detection bypass",
      "Reverse engineering and tampering resistance",
      "The backend APIs the app depends on",
    ],
    standards: ["OWASP MASVS", "OWASP MASTG", "CVSS"],
  },
  {
    id: "ai",
    name: "AI, LLM & MCP VAPT",
    short: "AI & MCP",
    summary:
      "Chatbots, copilots, RAG pipelines, agents and the MCP servers they connect to, tested for the failure modes that matter: injected instructions, leaked data and tools that do more than they should.",
    tests: [
      "Direct and indirect prompt injection",
      "System prompt and training data leakage",
      "Sensitive data exposure through RAG",
      "Excessive agency: tool and plugin abuse",
      "MCP servers: authentication, authorisation and exposed endpoints",
      "MCP tool poisoning, malicious tool descriptions and silent tool changes",
      "Token passthrough and confused-deputy flaws between MCP clients and servers",
    ],
    standards: [
      "OWASP Top 10 for LLM Applications",
      "MCP security best practices",
      "MITRE ATLAS",
      "NIST AI RMF",
    ],
  },
];

// How AI fits into an engagement. The funnel numbers on the page are illustrative.
export const aiTesting = {
  kicker: "AI-powered testing",
  title: "Machine-speed coverage, human-verified findings",
  body: "We pair AI agents with experienced practitioners. The agents do the exhaustive work no person has time for. People do the thinking no tool can, and sign off on everything you receive.",
  points: [
    {
      title: "Broader coverage",
      body: "Agents map every endpoint, parameter and role, and try thousands of payload variations, so nothing is skipped for lack of time.",
    },
    {
      title: "More time for depth",
      body: "The repetitive work runs in hours, which leaves more of the engagement for business logic and attack chains.",
    },
    {
      title: "No unverified noise",
      body: "Every lead an agent raises is reproduced by a practitioner before it can reach your report.",
    },
    {
      title: "Scoped and supervised",
      body: "Agents only touch agreed targets, within rate limits and test windows, with a person in charge throughout.",
    },
  ],
  funnel: [
    {
      by: "ai",
      stage: "Map",
      detail: "endpoints, parameters and roles",
      value: 1284,
    },
    {
      by: "ai",
      stage: "Probe",
      detail: "requests with mutated payloads",
      value: 38410,
    },
    { by: "ai", stage: "Triage", detail: "anomalies worth a look", value: 212 },
    { by: "human", stage: "Verify", detail: "reproduced by hand", value: 27 },
    {
      by: "human",
      stage: "Chain",
      detail: "issues combined into attack paths",
      value: 4,
    },
    {
      by: "human",
      stage: "Report",
      detail: "findings, with proof and fixes",
      value: 11,
    },
  ],
} as const;

export const method = [
  {
    title: "Scope and authorise",
    body: "We agree targets, test windows, accounts and rules of engagement, and get written authorisation before anything runs.",
  },
  {
    title: "Recon and threat model",
    body: "We map the attack surface and work out where a real attacker would focus.",
  },
  {
    title: "Test",
    body: "AI agents cover the breadth at machine speed; practitioners go deep on what they surface. Every finding is reproduced by hand.",
  },
  {
    title: "Report",
    body: "An executive summary, CVSS-scored findings, proof of concept and fix guidance for each issue.",
  },
  {
    title: "Retest",
    body: "Once you've fixed the issues, we verify each one and update the report with its closure.",
  },
] as const;

export const deliverables = [
  {
    title: "Executive summary",
    body: "Risk in plain language for leadership, with the few things that matter most.",
  },
  {
    title: "Technical findings",
    body: "Each issue with a CVSS score, affected assets, reproduction steps and evidence.",
  },
  {
    title: "Fix guidance",
    body: "Specific remediation advice your developers can act on, not generic best practice.",
  },
  {
    title: "Retest report",
    body: "Closure status for every finding after you fix it.",
  },
] as const;

export const principles = [
  {
    title: "AI for breadth, people for depth",
    body: "Agents cover far more ground than a person or a scanner can. The serious findings still come from practitioners who understand how your system is meant to work.",
  },
  {
    title: "No noise",
    body: "Every finding is reproduced and verified before it reaches your report. False positives don't make the cut.",
  },
  {
    title: "Safe by default",
    body: "Non-destructive testing, agreed windows and denial-of-service out of scope unless you ask for it.",
  },
] as const;

export const faq = [
  {
    q: "What does AI-powered testing mean in practice?",
    a: "AI agents handle the high-volume work: mapping the attack surface, crawling, generating and mutating payloads, and triaging responses. A practitioner reviews every lead, reproduces it by hand and decides what goes in the report. Nothing reaches you that a person hasn't verified.",
  },
  {
    q: "Is it safe to let AI agents test our systems?",
    a: "Agents work only against the targets in your signed scope, within agreed rate limits and test windows, and non-destructively by default. A practitioner supervises every run and can stop it at any time.",
  },
  {
    q: "How long does an assessment take?",
    a: "It depends on scope. A focused web app or API test usually takes days, not weeks. We give you a timeline with the proposal, after a short scoping call.",
  },
  {
    q: "What do you need from us?",
    a: "A defined scope, written authorisation, test accounts for each role, and a contact during testing. A staging environment is ideal; production works with agreed windows.",
  },
  {
    q: "Will testing disrupt our systems?",
    a: "Testing is non-destructive by default. Denial-of-service and data-modifying tests stay out of scope unless you explicitly ask for them.",
  },
  {
    q: "Do you retest after we fix things?",
    a: "Yes. We verify each fix and update the report so you have closure evidence for every finding.",
  },
  {
    q: "Can you test AI features built on third-party models?",
    a: "Yes. We test your application, prompts, retrieval, tools and MCP servers, which is where most risk lives, whichever model sits underneath.",
  },
] as const;

export const scope = {
  title: "Tell us what you'd like tested",
  body: "Share the targets, environment and any deadline. We'll come back with a scoped proposal and timeline.",
} as const;
