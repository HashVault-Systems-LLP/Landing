// Services copy. Standards are public methodologies we align testing to; claims about
// clients, certifications or empanelment belong here only once they can be backed up.
// Each service has its own page at /services/<slug>, with a sample report from
// public/reports (fictitious organisation, data and evidence).

export const hero = {
  badge: "AI-assisted · analyst-verified",
  title: "Penetration testing with proof behind every finding",
  body: "We test web apps, APIs, mobile apps, networks, Active Directory, cloud and AI systems. AI agents cover the ground at machine speed; our analysts reproduce every finding by hand, show how issues chain together and walk your team through the fix. You get a fixed quote before we start, and the retest is free.",
  primaryCta: "Request a quote",
  secondaryCta: "Browse services",
} as const;

type Point = { title: string; body: string };
type QA = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  short: string;
  summary: string;
  /** Why an organisation needs this test. */
  why: readonly Point[];
  tests: readonly string[];
  standards: readonly string[];
  /** How we run this kind of test, beyond the shared engagement method. */
  how: readonly Point[];
  faq: readonly QA[];
  /** The sample report: a PDF in public/reports, and findings taken from its contents. */
  report: {
    title: string;
    file: string;
    pages: number;
    findings: readonly string[];
  };
};

const reportFile = (slug: string) =>
  `/reports/hashvault-sample-report-${slug}.pdf`;

export const services: readonly Service[] = [
  {
    slug: "web-application",
    name: "Web application VAPT",
    short: "Web apps",
    summary:
      "Authenticated and unauthenticated testing of your web applications, from the login page to the business logic only a person would think to abuse.",
    why: [
      {
        title: "Your app is the front door",
        body: "Login, checkout and account pages are online around the clock, and they're the first thing an attacker looks at.",
      },
      {
        title: "Scanners miss the logic",
        body: "A scanner flags a missing header. It won't notice that changing an order number shows someone else's invoice.",
      },
      {
        title: "Audits and customers ask for it",
        body: "ISO 27001, SOC 2, PCI DSS and enterprise security questionnaires all expect an independent application test.",
      },
    ],
    tests: [
      "Authentication, sessions and access control, including IDOR",
      "Injection: SQL, command, template and XSS",
      "Business logic flaws and workflow bypasses",
      "File upload, SSRF and deserialisation",
      "Security headers, CORS and client-side storage",
    ],
    standards: ["OWASP Top 10", "OWASP WSTG", "OWASP ASVS", "CVSS"],
    how: [
      {
        title: "Map the application",
        body: "Every page, role and request the app makes, including JavaScript bundles and endpoints the UI doesn't show.",
      },
      {
        title: "Test as every role",
        body: "Two or more accounts per role, so we can check whether one user can reach another's data or a higher role's actions.",
      },
      {
        title: "Attack the workflows",
        body: "Payments, coupons, OTPs and password resets: the flows only a person thinks to abuse.",
      },
      {
        title: "Verify and chain",
        body: "Every lead reproduced by hand, and small issues combined into the attack paths they open.",
      },
    ],
    faq: [
      {
        q: "Do you test behind the login?",
        a: "Yes, and that's where most serious issues are. We ask for at least two accounts per role so we can test whether one user can reach another's data.",
      },
      {
        q: "Does this cover the API behind the app?",
        a: "The API calls the app makes are in scope. A dedicated API test goes further: every endpoint in your specification, including the ones the frontend never calls.",
      },
      {
        q: "Staging or production?",
        a: "Staging with production-like data is ideal. Production works too, in agreed windows and with test accounts, so real customers are never affected.",
      },
    ],
    report: {
      title: "Web application penetration test",
      file: reportFile("web-application"),
      pages: 28,
      findings: [
        "SQL injection in a product search sort parameter",
        "Broken object-level authorisation in the order invoice API",
        "No rate limiting on login OTP verification",
        "Host header injection in password reset links",
        "Stored cross-site scripting in product reviews",
      ],
    },
  },
  {
    slug: "api",
    name: "API VAPT",
    short: "APIs",
    summary:
      "REST and GraphQL APIs tested the way attackers use them: object by object, role by role, with the documentation and without it.",
    why: [
      {
        title: "APIs carry the data",
        body: "Your web app, mobile app and partners all talk to the same APIs. Every endpoint is a way into your data.",
      },
      {
        title: "Authorisation breaks one endpoint at a time",
        body: "Every endpoint has to check who's asking for which object. One that doesn't is enough.",
      },
      {
        title: "Old versions stay online",
        body: "v1 routes, debug endpoints and undocumented methods outlive the frontends that used them.",
      },
    ],
    tests: [
      "Broken object and function-level authorisation",
      "Authentication, token handling and JWT flaws",
      "Mass assignment and excessive data exposure",
      "Rate limiting and resource consumption",
      "GraphQL introspection, batching and depth abuse",
    ],
    standards: ["OWASP API Security Top 10", "OWASP ASVS", "CVSS"],
    how: [
      {
        title: "Build the inventory",
        body: "From your OpenAPI or GraphQL schema, Postman collections and live traffic, plus the endpoints nobody documented.",
      },
      {
        title: "Swap identities",
        body: "Every role against every object: IDs, tokens and tenants exchanged between test identities to find BOLA and BFLA.",
      },
      {
        title: "Abuse the inputs",
        body: "Mass assignment, injection, SSRF in webhooks and URL fields, and GraphQL batching and depth.",
      },
      {
        title: "Verify and chain",
        body: "Every lead reproduced by hand, with the request and response that prove it.",
      },
    ],
    faq: [
      {
        q: "What do you need from us?",
        a: "A specification or collection if you have one, tokens for each role, and two users or tenants per role for authorisation testing. No specification is fine: we'll build the inventory from traffic.",
      },
      {
        q: "REST and GraphQL?",
        a: "Both. Tell us about anything else, such as WebSockets, during scoping.",
      },
      {
        q: "Will testing change our data?",
        a: "Only through the test accounts you give us. Anything we create is listed in the report so it can be cleaned up.",
      },
    ],
    report: {
      title: "API penetration test",
      file: reportFile("api"),
      pages: 24,
      findings: [
        "Server-side request forgery in webhook verification",
        "Broken function-level authorisation on payout bank accounts",
        "Mass assignment that lets sellers change their own commission rate",
        "Legacy v1 API returning order data without authentication",
        "GraphQL batching that bypasses a coupon rate limit",
      ],
    },
  },
  {
    slug: "mobile-application",
    name: "Mobile application VAPT",
    short: "Mobile apps",
    summary:
      "Android and iOS apps tested on device: what the app stores, what it sends, and what its backend trusts it to do.",
    why: [
      {
        title: "Your app ships to attackers",
        body: "Anyone can download your app and take it apart. Keys, endpoints and logic inside it are effectively public.",
      },
      {
        title: "The phone can't be trusted",
        body: "On a rooted or jailbroken phone, any check the app makes locally can be switched off.",
      },
      {
        title: "Backends trust apps too much",
        body: "Prices, limits and flags sent from the device are a common source of serious bugs.",
      },
    ],
    tests: [
      "Insecure local storage and hard-coded secrets",
      "Certificate pinning and transport security",
      "Root and jailbreak detection bypass",
      "Reverse engineering and tampering resistance",
      "The backend APIs the app depends on",
    ],
    standards: ["OWASP MASVS", "OWASP MASTG", "CVSS"],
    how: [
      {
        title: "Take the build apart",
        body: "Decompile the app to find secrets, endpoints, insecure configuration and deep links.",
      },
      {
        title: "Run it on a test device",
        body: "Rooted and jailbroken devices with instrumentation, to inspect storage, logs and traffic as the app runs.",
      },
      {
        title: "Bypass the protections",
        body: "Certificate pinning, root detection and anti-tampering, to see how much they really hold back.",
      },
      {
        title: "Test the backend",
        body: "The APIs the app calls, checked for authorisation and for trusting values from the device.",
      },
    ],
    faq: [
      {
        q: "Android, iOS or both?",
        a: "Either or both. Send us the builds (APK or AAB for Android, an installable IPA for iOS) and test accounts.",
      },
      {
        q: "Do you need our source code?",
        a: "No. We test the compiled app the way an attacker would. Source access helps us confirm root causes faster, but it's optional.",
      },
      {
        q: "Does this include the backend API?",
        a: "The endpoints the app uses are in scope. A full API test covers the rest of the API.",
      },
    ],
    report: {
      title: "Mobile application penetration test",
      file: reportFile("mobile-application"),
      pages: 23,
      findings: [
        "Hard-coded payment gateway secret key in the Android app",
        "Order total calculated on the device and trusted by the server",
        "Deep link that loads any URL in an authenticated WebView",
        "Session token and customer data stored in plain text",
        "Login OTP written to the Android system log",
      ],
    },
  },
  {
    slug: "external-network",
    name: "External network VAPT",
    short: "External network",
    summary:
      "Everything you expose to the internet, tested from an attacker's position: VPNs, firewalls, mail, remote access, and forgotten hosts and subdomains.",
    why: [
      {
        title: "Edge devices are hit first",
        body: "VPN gateways and firewalls with known exploited vulnerabilities are one of the most common ways into an organisation.",
      },
      {
        title: "Your inventory is out of date",
        body: "Old subdomains, test servers and admin panels stay online long after anyone remembers them.",
      },
      {
        title: "One exposed service is enough",
        body: "An open RDP port, an unauthenticated build server or a dangling DNS record each give an attacker a starting point.",
      },
    ],
    tests: [
      "Exposed services across all TCP ports and key UDP services",
      "VPN, firewall and edge devices, including known-exploited CVEs",
      "Remote access: RDP, SSH and admin panels",
      "Subdomain takeover and DNS misconfiguration",
      "Email security: SPF, DKIM and DMARC",
      "TLS configuration and certificates",
    ],
    standards: ["PTES", "NIST SP 800-115", "CIS Controls", "CVSS"],
    how: [
      {
        title: "Discover",
        body: "Your IP ranges, domains and subdomains, collected from public sources and confirmed with you before anything active runs.",
      },
      {
        title: "Scan",
        body: "Every TCP port and the key UDP services on each in-scope host, with service and version detection.",
      },
      {
        title: "Test",
        body: "Exposed services checked for known vulnerabilities, weak authentication, default credentials and misconfiguration.",
      },
      {
        title: "Prove",
        body: "Exploitability confirmed safely, with the path an attacker would take written down step by step.",
      },
    ],
    faq: [
      {
        q: "Will scanning disrupt our services?",
        a: "Scans are rate-limited and run in agreed windows. We don't run denial-of-service tests unless you ask for them.",
      },
      {
        q: "Should we allow-list your IPs?",
        a: "For a true attacker's view, no. We share our source IPs in advance so your team can recognise the traffic. If you'd rather maximise coverage behind a WAF or IPS, we can test from an allow-listed position.",
      },
      {
        q: "How is this different from HashVault ASM?",
        a: "This is a point-in-time test by a practitioner. HashVault ASM, which we're building, will watch the same surface continuously between tests.",
      },
    ],
    report: {
      title: "External network penetration test",
      file: reportFile("external-network"),
      pages: 21,
      findings: [
        "Unauthenticated Jenkins server exposed to the internet",
        "SSL VPN firmware with a known remote code execution vulnerability",
        "Subdomain takeover of a promotional subdomain",
        "Remote Desktop exposed to the internet without MFA",
        "Email spoofing possible through a weak DMARC policy",
      ],
    },
  },
  {
    slug: "internal-network-ad",
    name: "Internal network & Active Directory VAPT",
    short: "Internal network & AD",
    summary:
      "An assumed-breach test from inside your network: how far an attacker gets from one compromised laptop, and how quickly they reach domain admin.",
    why: [
      {
        title: "Assume someone gets in",
        body: "A phishing email, a stolen laptop or an insider puts an attacker on your network. This test measures what happens next.",
      },
      {
        title: "Active Directory holds the keys",
        body: "Control of the domain means control of every machine and account in it.",
      },
      {
        title: "Flat networks spread breaches",
        body: "Without segmentation, one compromised workstation can reach the servers and databases that matter.",
      },
    ],
    tests: [
      "Kerberoasting, AS-REP roasting, delegation and ACL abuse",
      "AD Certificate Services misconfigurations (ESC1 and up)",
      "LLMNR and NBT-NS poisoning, and SMB relay",
      "Credential reuse and shared local administrator passwords",
      "Network segmentation and access to critical systems",
      "Missing patches and vulnerable internal services",
    ],
    standards: ["PTES", "NIST SP 800-115", "MITRE ATT&CK", "CVSS"],
    how: [
      {
        title: "Start from a foothold",
        body: "A standard domain user and a machine on the user network, like an attacker after a successful phish.",
      },
      {
        title: "Map the domain",
        body: "Users, groups, trusts, ACLs and certificate templates, graphed into the paths that lead to privileged accounts.",
      },
      {
        title: "Move and escalate",
        body: "Credentials, misconfigurations and weak protocols used to move laterally and escalate, carefully and step by step.",
      },
      {
        title: "Prove the impact",
        body: "How far we got, with evidence, without touching business data.",
      },
    ],
    faq: [
      {
        q: "Do you need to be on site?",
        a: "No. We can test remotely through a VPN or a test machine you place on the network. On-site testing in Bengaluru is possible too.",
      },
      {
        q: "Will you lock out accounts?",
        a: "We read your lockout policy first and keep any password guessing well below it.",
      },
      {
        q: "What happens to credentials you recover?",
        a: "They're listed in the report so you can reset them, and we securely delete our copies when the engagement ends.",
      },
    ],
    report: {
      title: "Internal network & Active Directory penetration test",
      file: reportFile("internal-network-ad"),
      pages: 20,
      findings: [
        "Kerberoastable service account with a weak password that is a Domain Admin",
        "Certificate template that lets any user impersonate Domain Admins (ESC1)",
        "LLMNR and NBT-NS poisoning that exposes password hashes",
        "One local administrator password shared by 61 workstations",
        "Production database reachable from the user VLAN",
      ],
    },
  },
  {
    slug: "cloud",
    name: "Cloud security assessment",
    short: "Cloud",
    summary:
      "Your AWS, Azure or GCP accounts reviewed against established benchmarks, plus the attack paths those misconfigurations open up.",
    why: [
      {
        title: "Misconfiguration causes most cloud breaches",
        body: "Public buckets, over-privileged roles and open management ports cause far more incidents than exotic exploits.",
      },
      {
        title: "IAM is hard to reason about",
        body: "Permissions combine in ways nobody intended, and a harmless-looking role can lead to administrator.",
      },
      {
        title: "A benchmark report isn't a priority list",
        body: "Automated checks return hundreds of results. We tell you which ones actually lead to a breach.",
      },
    ],
    tests: [
      "IAM: over-privileged roles, unused keys and missing MFA",
      "Public storage, snapshots and databases",
      "Network exposure: security groups and open management ports",
      "Logging, monitoring and encryption coverage",
      "Privilege escalation paths between services",
    ],
    standards: ["CIS Benchmarks", "AWS Well-Architected", "CSA CCM"],
    how: [
      {
        title: "Read-only access",
        body: "You create a read-only audit role. The review never needs write access.",
      },
      {
        title: "Benchmark",
        body: "Automated checks against the CIS benchmark for your provider, reviewed by hand to cut the noise.",
      },
      {
        title: "Trace attack paths",
        body: "How an attacker would get from an exposed resource or leaked key to sensitive data or admin rights.",
      },
      {
        title: "Validate",
        body: "With your agreement, the most serious paths demonstrated safely, so the risk isn't theoretical.",
      },
    ],
    faq: [
      {
        q: "Which clouds do you cover?",
        a: "AWS, Azure and GCP. The sample report is from an AWS engagement.",
      },
      {
        q: "What access do you need?",
        a: "A read-only role, for example SecurityAudit and ViewOnlyAccess on AWS. If you'd like attack paths demonstrated, we agree a limited test identity in writing first.",
      },
      {
        q: "Will it affect production?",
        a: "The review is read-only. Any active testing is limited to what you approve, in agreed windows.",
      },
    ],
    report: {
      title: "AWS cloud security assessment",
      file: reportFile("cloud"),
      pages: 21,
      findings: [
        "Public S3 bucket exposing daily customer exports",
        "Internet-facing EC2 instances allowing IMDSv1",
        "Old IAM user with AdministratorAccess, no MFA and 3-year-old keys",
        "Privilege escalation to administrator through iam:PassRole and Lambda",
        "Security groups allowing SSH and MySQL from the internet",
      ],
    },
  },
  {
    slug: "ai-llm-mcp",
    name: "AI, LLM & MCP VAPT",
    short: "AI, LLM & MCP",
    summary:
      "Chatbots, copilots, RAG pipelines, agents and the MCP servers they connect to, tested for the failure modes that matter: injected instructions, leaked data and tools that do more than they should.",
    why: [
      {
        title: "Models follow instructions from anywhere",
        body: "A review, an email or a web page your model reads can carry instructions it will act on.",
      },
      {
        title: "Agents can act",
        body: "Once a model can refund orders or query databases, a prompt injection becomes a real transaction.",
      },
      {
        title: "MCP servers are new and exposed",
        body: "MCP servers often ship without authentication and offer their tools to anyone who can reach them.",
      },
    ],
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
    how: [
      {
        title: "Map the system",
        body: "The model, system prompt, retrieval sources, tools and MCP servers, and who can reach each of them.",
      },
      {
        title: "Attack the prompt",
        body: "Direct and indirect prompt injection, jailbreaks and system prompt extraction.",
      },
      {
        title: "Attack the tools",
        body: "What each tool and MCP server lets the model do, and whether authorisation holds when the model is the caller.",
      },
      {
        title: "Follow the data",
        body: "What the model can leak: other users' data, internal documents and secrets in its context.",
      },
    ],
    faq: [
      {
        q: "Can you test AI features built on third-party models?",
        a: "Yes. We test your application, prompts, retrieval, tools and MCP servers, which is where most risk lives, whichever model sits underneath.",
      },
      {
        q: "Can you test an MCP server on its own?",
        a: "Yes. If you publish or run MCP servers, we test their authentication, tool descriptions, token handling and what each tool can reach.",
      },
      {
        q: "Will testing cause real actions?",
        a: "Only in the test environment or with test accounts you approve. Anything a tool does during testing is recorded in the report.",
      },
    ],
    report: {
      title: "AI, LLM & MCP penetration test",
      file: reportFile("ai-llm-mcp"),
      pages: 21,
      findings: [
        "MCP server exposing refund and order tools without authentication",
        "Indirect prompt injection in product reviews that triggers refunds",
        "get_order tool returning any customer's order (BOLA)",
        "Data exfiltration through Markdown image rendering",
        "Knowledge base returning internal documents to customers",
      ],
    },
  },
];

export const serviceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);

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
  {
    q: "Are you CERT-In empanelled?",
    a: "No. If a regulator or your customer requires a CERT-In empanelled auditor, we'll tell you before you order, so you never pay for a report you can't use.",
  },
] as const;

// Shared questions added under each service's own FAQ.
export const sharedFaq = [faq[2], faq[4], faq[5], faq[7]] as const;

export const scope = {
  title: "Tell us what you'd like tested",
  body: "Share the targets, environment and any deadline. We'll come back with a fixed quote and a timeline.",
} as const;

// The sample report gate on each service page.
export const sampleReport = {
  kicker: "Sample report",
  title: "See what you'll get before you book",
  body: "A full report from a fictitious engagement: executive summary, scope and method, attack narrative, and every finding with evidence, CVSS score and fix guidance.",
  note: "Fictitious organisation, data and evidence.",
} as const;
