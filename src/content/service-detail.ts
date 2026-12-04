// The long-form half of each service page: a plain-language overview, the coverage map
// (areas and the specific checks in each), the engagement phases with what each one
// produces, and what we need from you. Keyed by service slug (see services.ts).
// Describe method and scope only: no client names, results or numbers we can't back up.

export type ServiceDetail = {
  overview: readonly string[];
  coverage: readonly { area: string; summary: string; checks: readonly string[] }[];
  phases: readonly { title: string; body: string; out: string }[];
  needs: readonly string[];
};

// The last two phases read the same for every service.
const report = {
  title: "Report",
  body: "Each finding reproduced, scored with CVSS v4.0 and written up with evidence, business impact and a fix. Related issues are combined into the attack paths they open.",
  out: "Executive summary and technical report",
};
const retest = {
  title: "Retest",
  body: "Once you've fixed the issues, we test each finding again and record its status.",
  out: "Retest report with closure for every finding",
};

export const serviceDetail: Record<string, ServiceDetail> = {
  "web-application": {
    overview: [
      "A web application test looks at your app the way an attacker would: first as an anonymous visitor, then as each kind of logged-in user. We map every page, request and role, then try to read data, take actions and reach accounts that should be out of reach.",
      "AI agents handle the breadth: crawling, fuzzing every parameter, trying thousands of payload variations. The serious findings usually come from the part tools can't do, which is understanding what your app is meant to allow and finding the request that breaks that rule.",
    ],
    coverage: [
      {
        area: "Authentication & sessions",
        summary: "How users prove who they are, and how long that proof lasts.",
        checks: [
          "Login, signup, OTP and password-reset flows",
          "Brute force and rate limits on passwords and OTPs",
          "Session tokens: generation, expiry, logout and fixation",
          "MFA and single sign-on (SAML, OAuth, OIDC)",
          "JWT signing, validation and claims",
        ],
      },
      {
        area: "Access control",
        summary: "Whether each user can reach only what they should.",
        checks: [
          "One user reading or changing another's data (IDOR)",
          "Ordinary users reaching admin functions",
          "Isolation between customer accounts in multi-tenant apps",
          "Object references in URLs, APIs and file downloads",
        ],
      },
      {
        area: "Injection & input handling",
        summary: "What happens when an input carries code instead of data.",
        checks: [
          "SQL and NoSQL injection",
          "Cross-site scripting: reflected, stored and DOM-based",
          "Server-side template and command injection",
          "XML external entities and insecure deserialisation",
          "Server-side request forgery (SSRF)",
        ],
      },
      {
        area: "Business logic",
        summary: "Flows that work as coded, but not as intended.",
        checks: [
          "Price, quantity and discount manipulation",
          "Coupon, referral and reward abuse",
          "Race conditions in payments, transfers and limits",
          "Skipping steps in multi-step workflows",
        ],
      },
      {
        area: "Files & the browser",
        summary: "What users upload, and what the browser keeps.",
        checks: [
          "File uploads: type checks, storage and execution",
          "CORS, CSP and security headers",
          "Secrets and hidden endpoints in JavaScript bundles",
          "Sensitive data in local storage and caches",
        ],
      },
    ],
    phases: [
      {
        title: "Scope and access",
        body: "We agree the URLs, roles and test windows, and check your test accounts work before testing starts.",
        out: "Signed scope and rules of engagement",
      },
      {
        title: "Map the application",
        body: "We crawl the app as each role, unpack its JavaScript, and list every page, endpoint, parameter and permission, including the ones the UI never shows.",
        out: "An inventory of pages, endpoints and roles",
      },
      {
        title: "Test",
        body: "Agents cover the breadth. Analysts work through access control, business logic and the flows that matter most to your business, with two or more accounts per role.",
        out: "Verified findings, critical ones reported the same day",
      },
      report,
      retest,
    ],
    needs: [
      "The URLs to test, and whether that's staging or production",
      "At least two test accounts for each role",
      "Agreed test windows and a contact on your side",
      "API documentation, if you have it (optional)",
    ],
  },

  api: {
    overview: [
      "An API test covers every endpoint your API exposes, not just the ones your app happens to call. We build an inventory from your specification, collections and live traffic, then test each endpoint with identities swapped between users, roles and tenants.",
      "Most serious API bugs are authorisation bugs: an endpoint that returns or changes an object without checking who's asking. Scanners can't see them, because the response looks perfectly normal. Only the data in it is wrong.",
    ],
    coverage: [
      {
        area: "Authorisation",
        summary: "Who can read or change which object.",
        checks: [
          "Object-level authorisation (BOLA) on every ID",
          "Function-level authorisation: user tokens on admin routes",
          "Tenant isolation in multi-tenant APIs",
          "Property-level access: fields a role shouldn't see or set",
        ],
      },
      {
        area: "Authentication & tokens",
        summary: "How callers prove who they are.",
        checks: [
          "API keys, OAuth flows and token scopes",
          "JWT algorithm, signature and expiry handling",
          "Tokens reused across environments and services",
          "Password-reset and OTP endpoints",
        ],
      },
      {
        area: "Input & data exposure",
        summary: "What the API accepts, and what it gives back.",
        checks: [
          "Mass assignment of fields like role, price or status",
          "Injection through parameters, headers and JSON bodies",
          "SSRF through webhooks and URL fields",
          "More data in responses than the client needs",
        ],
      },
      {
        area: "Abuse & limits",
        summary: "How the API holds up to automated misuse.",
        checks: [
          "Rate limits on login, OTP and expensive operations",
          "Pagination and bulk-export abuse",
          "Business flows abused at scale: signups, coupons, transfers",
        ],
      },
      {
        area: "GraphQL & old versions",
        summary: "The parts that outlive the frontends that used them.",
        checks: [
          "GraphQL introspection, batching, aliases and query depth",
          "Old API versions and undocumented methods",
          "Debug, health and internal endpoints left public",
        ],
      },
    ],
    phases: [
      {
        title: "Scope and access",
        body: "Endpoints, environments, roles and rate limits agreed in writing, with tokens for each role.",
        out: "Signed scope and rules of engagement",
      },
      {
        title: "Build the inventory",
        body: "From your OpenAPI or GraphQL schema, Postman collections and live traffic, plus the endpoints nobody documented.",
        out: "A complete endpoint inventory",
      },
      {
        title: "Swap identities, abuse inputs",
        body: "Every role against every object, with IDs, tokens and tenants exchanged. Then mass assignment, injection, SSRF and rate limits.",
        out: "Verified findings, critical ones reported the same day",
      },
      report,
      retest,
    ],
    needs: [
      "An OpenAPI or GraphQL schema, or a Postman collection, if you have one",
      "Tokens or credentials for each role",
      "Two users or tenants per role, for authorisation testing",
      "The environment to test, and agreed windows",
    ],
  },

  "mobile-application": {
    overview: [
      "Once it's published, your app is a package anyone can download, unpack and run on a phone they control. We look at what's inside it, what it stores on the device, what it sends over the network, and what its backend accepts without checking.",
      "We test on rooted Android and jailbroken iOS devices with instrumentation, so client-side protections can be switched off and the app's real behaviour observed, the way an attacker would see it.",
    ],
    coverage: [
      {
        area: "Code & secrets",
        summary: "What anyone can pull out of your app.",
        checks: [
          "Hard-coded API keys, tokens and credentials",
          "Hidden endpoints, feature flags and debug code",
          "How much logic obfuscation really protects",
        ],
      },
      {
        area: "Data on the device",
        summary: "What stays on the phone.",
        checks: [
          "Local databases, preferences and keychain/keystore use",
          "Logs, caches, screenshots and the clipboard",
          "Backups and files other apps can read",
        ],
      },
      {
        area: "Network",
        summary: "What travels between the app and your servers.",
        checks: [
          "TLS configuration and certificate pinning",
          "Sensitive data in requests, URLs and headers",
          "Pinning bypass, to see traffic as an attacker would",
        ],
      },
      {
        area: "Platform & integrations",
        summary: "How the app talks to the phone and to other apps.",
        checks: [
          "Deep links and intent handling",
          "WebViews and JavaScript bridges",
          "Exported activities, services and content providers",
          "Biometric and local authentication",
        ],
      },
      {
        area: "Backend trust",
        summary: "What the server accepts from the app.",
        checks: [
          "Prices, limits and flags sent from the device",
          "Authorisation on the APIs the app calls",
          "Root and tamper checks the server relies on",
        ],
      },
    ],
    phases: [
      {
        title: "Scope and builds",
        body: "Platforms, builds, the backend environment and test accounts agreed.",
        out: "Signed scope and rules of engagement",
      },
      {
        title: "Take the build apart",
        body: "Decompile and review the package for secrets, endpoints, insecure configuration and deep links.",
        out: "Static review of the package",
      },
      {
        title: "Run it instrumented",
        body: "On rooted and jailbroken devices: storage, logs, traffic and protections tested while the app runs. Then the APIs it calls, checked for trusting the device.",
        out: "Verified findings, critical ones reported the same day",
      },
      report,
      { ...retest, body: "We test each finding again on your next build and record its status." },
    ],
    needs: [
      "An Android build (APK or AAB) and/or an installable iOS build",
      "Test accounts for each role",
      "The backend environment the build points at",
      "Source code is optional; it helps us confirm root causes faster",
    ],
  },

  "external-network": {
    overview: [
      "An external test starts where any attacker starts: with your name, your domains and your IP ranges. We find everything you expose to the internet, confirm with you that it's yours, and test each service for the weaknesses attackers exploit first.",
      "It often turns up assets that aren't on anyone's list: an old staging server, a forgotten subdomain, a management panel left open. Finding those is part of the job.",
    ],
    coverage: [
      {
        area: "Discovery",
        summary: "Finding what's yours before testing it.",
        checks: [
          "Subdomains from certificates, DNS and public sources",
          "IP ranges and cloud-hosted assets",
          "Ownership confirmed with you before anything active runs",
        ],
      },
      {
        area: "Ports & services",
        summary: "What's listening, and what it lets in.",
        checks: [
          "All 65,535 TCP ports and key UDP services",
          "Service and version detection",
          "Default credentials and weak authentication",
        ],
      },
      {
        area: "Edge devices",
        summary: "The devices attackers go after first.",
        checks: [
          "VPN gateways and firewalls against known-exploited vulnerabilities",
          "Remote access: RDP, SSH, Citrix and admin panels",
          "Management interfaces exposed to the internet",
        ],
      },
      {
        area: "DNS, mail & TLS",
        summary: "The plumbing around your domains.",
        checks: [
          "Subdomain takeover and dangling DNS records",
          "SPF, DKIM and DMARC, and whether your domain can be spoofed",
          "TLS versions, ciphers and certificates",
        ],
      },
      {
        area: "Web exposure",
        summary: "Everything answering on ports 80 and 443.",
        checks: [
          "Forgotten staging, test and admin sites",
          "Exposed files, backups and directory listings",
          "Known vulnerabilities in public-facing software",
        ],
      },
    ],
    phases: [
      {
        title: "Scope",
        body: "Domains and ranges agreed. We share our source IPs so your team recognises the traffic.",
        out: "Signed scope and rules of engagement",
      },
      {
        title: "Discover",
        body: "Public sources and DNS collected, and every asset confirmed with you before active testing.",
        out: "An asset inventory, unknowns included",
      },
      {
        title: "Scan and test",
        body: "Every TCP port and key UDP services, rate-limited and in agreed windows. Exposed services tested, and exploitability confirmed safely.",
        out: "Verified findings, critical ones reported the same day",
      },
      report,
      retest,
    ],
    needs: [
      "Your domains and IP ranges. Domains alone are fine: we'll find the rest and confirm with you",
      "Test windows and an emergency contact",
      "A decision on allow-listing our IPs. We'll explain the trade-off",
    ],
  },

  "internal-network-ad": {
    overview: [
      "An internal test assumes the first part of an attack has already worked: someone clicked a phishing link, or a laptop was stolen. Starting from one ordinary user account on one machine, we find out how far an attacker can get, and how quickly.",
      "Most internal paths run through Active Directory: weak service account passwords, misconfigured permissions, and certificate templates that let an ordinary user become a domain administrator. We map those paths, then walk them carefully.",
    ],
    coverage: [
      {
        area: "Active Directory",
        summary: "Paths from a normal user to control of the domain.",
        checks: [
          "Kerberoasting and AS-REP roasting",
          "ACL and delegation abuse",
          "AD Certificate Services misconfigurations (ESC1 and up)",
          "Domain trusts and privileged group membership",
        ],
      },
      {
        area: "Credentials",
        summary: "How passwords and hashes move around your network.",
        checks: [
          "LLMNR, NBT-NS and mDNS poisoning",
          "SMB and NTLM relay",
          "Shared local administrator passwords",
          "Credentials in scripts, file shares and group policy",
        ],
      },
      {
        area: "Segmentation",
        summary: "What one compromised machine can reach.",
        checks: [
          "User network to servers and databases",
          "Access to backups and management interfaces",
          "Cardholder-data segmentation, where PCI DSS applies",
        ],
      },
      {
        area: "Hosts & services",
        summary: "The machines themselves.",
        checks: [
          "Missing patches and vulnerable internal services",
          "Misconfigured file shares",
          "Legacy protocols still switched on",
        ],
      },
    ],
    phases: [
      {
        title: "Scope and foothold",
        body: "Ranges, exclusions and the starting point agreed. Fragile systems are listed and avoided.",
        out: "Signed scope and rules of engagement",
      },
      {
        title: "Map the domain",
        body: "Users, groups, ACLs, trusts and certificate templates, graphed into the paths that lead to privileged accounts.",
        out: "A map of attack paths",
      },
      {
        title: "Move and escalate",
        body: "Paths walked step by step, below your lockout threshold, proving impact without touching business data.",
        out: "Verified findings, critical ones reported the same day",
      },
      report,
      { ...retest, body: "Once you've fixed the issues, we check each fix and walk the paths again." },
    ],
    needs: [
      "A standard domain user account",
      "A machine on the user network, or a VPN connection to one",
      "Your account lockout policy",
      "Test windows and a contact on your side",
    ],
  },

  cloud: {
    overview: [
      "A cloud assessment reviews how your AWS, Azure or GCP accounts are set up: who can do what, what's exposed to the internet, what's logged and what's encrypted. It runs with read-only access, so nothing in your environment changes.",
      "Benchmarks produce long lists. We go further and trace which misconfigurations actually connect: the public resource, the over-privileged role and the missing log that together hand an attacker your data.",
    ],
    coverage: [
      {
        area: "Identity & access",
        summary: "Who and what can act in your accounts.",
        checks: [
          "Over-privileged roles, users and service accounts",
          "Unused access keys and missing MFA",
          "Privilege escalation paths, such as iam:PassRole",
          "Cross-account and third-party trust",
        ],
      },
      {
        area: "Exposure",
        summary: "What the internet can reach.",
        checks: [
          "Public storage, snapshots and databases",
          "Security groups and open management ports",
          "Internet-facing compute and metadata service settings",
        ],
      },
      {
        area: "Data protection",
        summary: "How your data is protected at rest.",
        checks: [
          "Encryption at rest and in transit",
          "Key management and secrets storage",
          "Backups and who can reach them",
        ],
      },
      {
        area: "Logging & detection",
        summary: "Whether you'd notice an attacker.",
        checks: [
          "CloudTrail, activity and audit logs",
          "Alerts on sensitive changes",
          "Log retention, and protection from tampering",
        ],
      },
      {
        area: "Workloads & pipelines",
        summary: "The things that deploy and run your code.",
        checks: [
          "Managed Kubernetes and container settings, where in scope",
          "CI/CD credentials and pipeline permissions",
          "Serverless functions and the roles they run as",
        ],
      },
    ],
    phases: [
      {
        title: "Read-only access",
        body: "You create a read-only audit role. The review never needs write access.",
        out: "Access set up in minutes",
      },
      {
        title: "Benchmark and review",
        body: "Automated checks against the CIS benchmark for your provider, reviewed by hand to cut the noise.",
        out: "A prioritised list, not a raw scanner dump",
      },
      {
        title: "Trace and validate attack paths",
        body: "How an attacker gets from an exposed resource or a leaked key to sensitive data or admin rights. With your agreement, the most serious paths are demonstrated safely.",
        out: "Verified attack paths, critical ones reported the same day",
      },
      report,
      retest,
    ],
    needs: [
      "A read-only audit role, for example SecurityAudit and ViewOnlyAccess on AWS",
      "The accounts, subscriptions or projects in scope",
      "A contact who knows the architecture",
      "Written approval before any attack path is demonstrated",
    ],
  },

  "ai-llm-mcp": {
    overview: [
      "An AI security test looks at everything around the model: the system prompt, the documents it retrieves, the tools it can call, the MCP servers it connects to, and the people and content that can talk to it. That's where the risk lives, whichever model sits underneath.",
      "We test for the failures specific to AI systems: instructions hidden in content the model reads, data it can be talked into revealing, and tools that let a manipulated model act on your systems.",
    ],
    coverage: [
      {
        area: "Prompt injection",
        summary: "Getting the model to follow someone else's instructions.",
        checks: [
          "Direct injection and jailbreaks",
          "Indirect injection through documents, emails, web pages and reviews",
          "System prompt extraction",
        ],
      },
      {
        area: "Data exposure",
        summary: "What the model can be talked into revealing.",
        checks: [
          "Other users' data surfacing through retrieval (RAG)",
          "Secrets and internal documents in the model's context",
          "Exfiltration through links, images and Markdown rendering",
        ],
      },
      {
        area: "Tools & agency",
        summary: "What a manipulated model can do.",
        checks: [
          "What each tool lets the model read or change",
          "Authorisation when the model calls tools for a user",
          "Actions taken without the user confirming them",
        ],
      },
      {
        area: "MCP servers",
        summary: "The servers that hand tools to your models.",
        checks: [
          "Authentication and authorisation on MCP endpoints",
          "Tool poisoning and malicious tool descriptions",
          "Token passthrough and confused-deputy flaws",
          "Tool definitions that change silently",
        ],
      },
      {
        area: "The surrounding app",
        summary: "Where the AI feature lives.",
        checks: [
          "The web app and APIs around the AI feature",
          "Rate limits and cost abuse",
          "Logging of prompts and tool calls",
        ],
      },
    ],
    phases: [
      {
        title: "Scope",
        body: "Which assistants, agents and MCP servers are in scope, which tools are safe to trigger, and in which environment.",
        out: "Signed scope and rules of engagement",
      },
      {
        title: "Map the system",
        body: "The model, system prompt, retrieval sources, tools and MCP servers, and who can reach each of them.",
        out: "A map of what your AI can see and do",
      },
      {
        title: "Attack prompts, data and tools",
        body: "Direct and indirect injection, data extraction, then every tool and MCP server, with authorisation checked when the model is the caller.",
        out: "Verified findings, critical ones reported the same day",
      },
      report,
      retest,
    ],
    needs: [
      "Access to the AI feature as each type of user",
      "The system prompt, tools and data sources, if you can share them",
      "MCP server endpoints and how clients connect",
      "A test environment where tool actions are safe to trigger",
    ],
  },
};

export const detailFor = (slug: string) => {
  const d = serviceDetail[slug];
  if (!d) throw new Error(`No service detail for "${slug}"`);
  return d;
};
