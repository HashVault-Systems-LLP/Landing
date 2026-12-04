// Use-case pages at /use-cases/<slug>: the situations that bring teams to us, and the
// testing we recommend for each. Same rule as everywhere: describe what we do and how,
// never claim clients, results or credentials we can't back up.
import { auditNote } from "./industries";

type Point = { title: string; body: string };
type QA = { q: string; a: string };

export type UseCase = {
  slug: string;
  name: string;
  short: string;
  title: string;
  summary: string;
  /** "You're here if…": the moments that trigger this need. */
  triggers: readonly string[];
  /** What makes this situation hard. */
  challenges: readonly Point[];
  /** The services we'd put in scope, and the role each plays. */
  plan: readonly { slug: string; role: string }[];
  /** How the engagement runs for this situation. */
  steps: readonly { title: string; body: string; out: string }[];
  outcomes: readonly string[];
  industries: readonly string[];
  faq: readonly QA[];
};

export const useCases: readonly UseCase[] = [
  {
    slug: "audit-compliance",
    name: "Audit & compliance evidence",
    short: "Audit & compliance",
    title: "Penetration testing for audits and compliance",
    summary:
      "A dated, independent test and a retest report for SOC 2, ISO 27001, PCI DSS and the RBI, SEBI and IRDAI frameworks, scoped to the systems your auditor will look at.",
    triggers: [
      "Your SOC 2 or ISO 27001 audit is coming up and the auditor expects a recent penetration test",
      "PCI DSS 11.4 asks for external, internal and segmentation testing every year",
      "An RBI, SEBI or IRDAI framework asks for periodic VAPT with findings closed on time",
    ],
    challenges: [
      {
        title: "Scope has to match the audit",
        body: "Testing the wrong systems produces a report the auditor can't use. The scope has to follow the systems inside your audit boundary.",
      },
      {
        title: "Closure matters as much as findings",
        body: "Auditors look for evidence that issues were fixed. A report full of open critical findings raises more questions than it answers.",
      },
      {
        title: "Audit dates don't move",
        body: "Testing, fixing and retesting all have to fit before fieldwork starts, with time to spare.",
      },
    ],
    plan: [
      { slug: "web-application", role: "The applications inside your audit boundary." },
      { slug: "api", role: "The APIs behind them, tested role by role." },
      { slug: "external-network", role: "Everything you expose to the internet. Most frameworks ask for it." },
      { slug: "internal-network-ad", role: "Internal and segmentation testing, as PCI DSS 11.4 describes." },
      { slug: "cloud", role: "The cloud accounts that hold in-scope data." },
    ],
    steps: [
      {
        title: "Scope against the audit",
        body: "We start from your audit scope and control list, agree which systems the test must cover, and work back from the date you need the report.",
        out: "A scope your auditor will recognise",
      },
      {
        title: "Test",
        body: "Testing runs in agreed windows. Critical issues are reported the same day, so fixing can start while we're still testing.",
        out: "Verified findings as they're confirmed",
      },
      {
        title: "Report",
        body: "Scope, dates, method, CVSS-scored findings, evidence and fix guidance: the structure audit reviews look for.",
        out: "Executive summary and technical report",
      },
      {
        title: "Fix and retest",
        body: "You fix; we test each finding again and record its status.",
        out: "Retest report showing closure",
      },
    ],
    outcomes: [
      "A dated, independent penetration test report",
      "A retest report with the closure status of every finding",
      "An executive summary you can hand to auditors and customers",
      "Scope and method written up for the auditor to review",
    ],
    industries: ["banking", "fintech", "healthcare", "saas"],
    faq: [
      {
        q: "Will our auditor accept your report?",
        a: `Our reports include what audit reviews look for: scope, dates, method, CVSS-rated findings, evidence and closure status. Your auditor decides how it's used. ${auditNote}`,
      },
      {
        q: "Are you CERT-In empanelled?",
        a: "No. If a regulator or your customer requires a CERT-In empanelled auditor, we'll tell you before you order, so you never pay for a report you can't use.",
      },
      {
        q: "Our audit is soon. Can you fit it in?",
        a: "Tell us the audit date when you request a quote. We'll say plainly whether the timeline works before you commit to anything.",
      },
    ],
  },
  {
    slug: "pre-launch",
    name: "Before a product launch",
    short: "Pre-launch testing",
    title: "Security testing before you launch",
    summary:
      "Test a new app, API or major release before real users and real attackers see it, while fixes are still a code change and not an incident.",
    triggers: [
      "You're launching a new product, app or customer-facing feature",
      "A rebuilt login, new payment flow or new permission model is about to ship",
      "A partner or early enterprise customer wants to see a security test before go-live",
    ],
    challenges: [
      {
        title: "Launch dates are fixed",
        body: "Testing has to fit between feature freeze and go-live, with time left to fix what we find.",
      },
      {
        title: "New code, new mistakes",
        body: "Fresh authentication, payment and permission logic is exactly where the serious bugs are.",
      },
      {
        title: "Cheaper before release",
        body: "Fixing an access-control flaw before launch is a pull request. After launch, it can mean telling customers their data was exposed.",
      },
    ],
    plan: [
      { slug: "web-application", role: "The new app or feature, tested as every role." },
      { slug: "api", role: "The endpoints behind it, including the ones the UI doesn't call yet." },
      { slug: "mobile-application", role: "If you're shipping a new app or app version." },
      { slug: "cloud", role: "If the launch brings new cloud infrastructure." },
    ],
    steps: [
      {
        title: "Scope the release",
        body: "We agree what's new, what changed and what's out of scope, and plan the test around your freeze and go-live dates.",
        out: "A test plan that fits the release",
      },
      {
        title: "Test in staging",
        body: "Testing runs against a staging build with production-like data and accounts for every role.",
        out: "Verified findings, critical ones the same day",
      },
      {
        title: "Fix while we test",
        body: "Your engineers get each verified finding with a fix as soon as it's confirmed, not at the end.",
        out: "Fix guidance per finding",
      },
      {
        title: "Retest before go-live",
        body: "We confirm the fixes hold on the release candidate.",
        out: "Report and retest report",
      },
    ],
    outcomes: [
      "Serious issues found and fixed before customers arrive",
      "A report you can show partners and early enterprise customers",
      "A retest confirming the fixes made it into the release",
      "A baseline to compare the next release against",
    ],
    industries: ["fintech", "saas", "healthcare"],
    faq: [
      {
        q: "How much notice do you need?",
        a: "As much as you can give. Share the go-live date when you request a quote and we'll tell you honestly whether the timeline works.",
      },
      {
        q: "Can you test in staging?",
        a: "Yes, and for a launch it's the right place: production-like data, no real customers, and room to try riskier requests.",
      },
      {
        q: "What if the release date moves?",
        a: "Tell us as early as you can. We'll move the test window to match the build you actually ship.",
      },
    ],
  },
  {
    slug: "enterprise-deals",
    name: "Enterprise deals & security reviews",
    short: "Enterprise deals",
    title: "Pass the security review and close the deal",
    summary:
      "The third-party penetration test your enterprise customers, partner banks and security questionnaires ask for, with a summary you can share under NDA.",
    triggers: [
      "A customer's security questionnaire asks for a penetration test from the last 12 months",
      "A partner bank or enterprise procurement team wants evidence before signing",
      "Investors or an acquirer are running technical due diligence",
    ],
    challenges: [
      {
        title: "Deals wait on it",
        body: "A missing pentest can hold up procurement. Buyers want a recent, independent report, not a self-assessment.",
      },
      {
        title: "You can't share everything",
        body: "A full technical report is a guide to your weaknesses. Customers need assurance, not exploit details.",
      },
      {
        title: "Every buyer asks differently",
        body: "Scope, dates, retest status, who did the testing: the same questions, phrased a dozen ways.",
      },
    ],
    plan: [
      { slug: "web-application", role: "The product your customers log into." },
      { slug: "api", role: "The API your customers and integrations use." },
      { slug: "cloud", role: "Where your customers' data lives." },
      { slug: "ai-llm-mcp", role: "If buyers ask about your AI features, and they increasingly do." },
    ],
    steps: [
      {
        title: "Scope what buyers ask about",
        body: "We look at the questionnaires and requirements you're facing and scope the test to answer them.",
        out: "A scope that matches buyer questions",
      },
      {
        title: "Test",
        body: "The product, its API and the cloud behind it, verified by hand.",
        out: "Verified findings, critical ones the same day",
      },
      {
        title: "Fix and retest",
        body: "Closure status matters to buyers as much as the test itself.",
        out: "Retest report",
      },
      {
        title: "Share safely",
        body: "An executive summary with scope, dates, overall risk and closure status, written to be shared under NDA. The full report stays with your engineers.",
        out: "A shareable summary and a full report",
      },
    ],
    outcomes: [
      "An executive summary you can share with customers under NDA",
      "A full technical report for your engineers",
      "A retest report showing what was fixed",
      "Clear answers to the questions buyers ask: who tested, when, and what",
    ],
    industries: ["saas", "fintech", "healthcare"],
    faq: [
      {
        q: "What can we show customers?",
        a: "The executive summary: scope, dates, overall risk and closure status, without the technical detail an attacker could use.",
      },
      {
        q: "Does it need to be renewed?",
        a: "Most questionnaires ask for a test from the last 12 months, and after major changes. Plan for at least an annual test.",
      },
      {
        q: "A customer needs it soon. Can you help?",
        a: "Usually. A focused web app and API test runs in days. Tell us the deadline when you request a quote.",
      },
    ],
  },
  {
    slug: "ai-features",
    name: "Shipping AI features",
    short: "AI features",
    title: "Ship AI features without shipping new ways in",
    summary:
      "Chatbots, copilots, RAG search, agents and MCP integrations tested before they reach customers or get access to your systems.",
    triggers: [
      "You're launching a customer-facing chatbot, copilot or AI search",
      "An agent is getting tools that read or change data: refunds, tickets, database queries",
      "You publish an MCP server, or connect your AI to third-party ones",
    ],
    challenges: [
      {
        title: "New ways to fail",
        body: "Prompt injection, data leaking through retrieval and over-powered tools aren't covered by a classic web application test.",
      },
      {
        title: "The model is a new kind of user",
        body: "Authorisation has to hold when the caller is a model acting on text written by someone else.",
      },
      {
        title: "It keeps changing",
        body: "Behaviour depends on prompts, retrieved documents and tool descriptions that change far more often than code.",
      },
    ],
    plan: [
      { slug: "ai-llm-mcp", role: "The model's prompts, retrieval, tools and MCP servers." },
      { slug: "web-application", role: "The app the AI feature lives in." },
      { slug: "api", role: "The APIs the AI's tools call on your behalf." },
    ],
    steps: [
      {
        title: "Map the system",
        body: "The model, system prompt, retrieval sources, tools and MCP servers, and who can reach each of them.",
        out: "A map of what your AI can see and do",
      },
      {
        title: "Attack the prompt and the data",
        body: "Direct and indirect prompt injection, system prompt extraction, and data the model can be talked into revealing.",
        out: "Verified findings with the exact prompt or document",
      },
      {
        title: "Attack the tools",
        body: "What each tool and MCP server lets the model do, and whether authorisation holds when the model is the caller.",
        out: "Findings with the tool calls that prove them",
      },
      {
        title: "Fix and retest",
        body: "Fixes for prompts, retrieval permissions and tool authorisation, then a retest of each one.",
        out: "Report and retest report",
      },
    ],
    outcomes: [
      "Each finding with the prompt, document or tool call that triggered it",
      "Fixes for prompts, retrieval permissions and tool authorisation",
      "A clear picture of what your AI can reach, and what it shouldn't",
      "A retest report confirming the fixes",
    ],
    industries: ["saas", "banking", "fintech", "healthcare"],
    faq: [
      {
        q: "We use a third-party model. What is there to test?",
        a: "Almost everything that matters: your prompts, retrieval, tools, MCP servers and the app around them. That's where the risk lives, whichever model sits underneath.",
      },
      {
        q: "Will testing trigger real actions?",
        a: "Only in a test environment or with test accounts you approve. Anything a tool does during testing is recorded in the report.",
      },
      {
        q: "Our prompts change every week. Is a test still useful?",
        a: "Yes. The serious issues are usually structural, such as what a tool can reach, and they don't change with a prompt edit. We'll point out which changes should trigger a retest.",
      },
    ],
  },
  {
    slug: "cloud-migration",
    name: "Cloud migration & new infrastructure",
    short: "Cloud migration",
    title: "Check your cloud after the move",
    summary:
      "A review of your AWS, Azure or GCP setup after a migration or a big infrastructure change, before misconfigurations become exposures.",
    triggers: [
      "You've moved workloads to AWS, Azure or GCP",
      "You've set up new accounts, a Kubernetes cluster or a new CI/CD pipeline",
      "Your team grew fast and nobody is sure who can access what",
    ],
    challenges: [
      {
        title: "Defaults aren't hardened",
        body: "A migration under deadline leaves open security groups, public buckets and broad roles behind.",
      },
      {
        title: "Permissions sprawl",
        body: "Roles and keys pile up, and permissions combine in ways nobody intended.",
      },
      {
        title: "Exposure changes quietly",
        body: "One console change can put a database or a snapshot on the internet.",
      },
    ],
    plan: [
      { slug: "cloud", role: "IAM, exposure, logging and encryption, plus the attack paths between them." },
      { slug: "external-network", role: "What the new setup exposes to the internet." },
    ],
    steps: [
      {
        title: "Read-only access",
        body: "You create a read-only audit role. Nothing in your environment changes.",
        out: "Access in minutes, no write permissions",
      },
      {
        title: "Benchmark and review",
        body: "Automated checks against the CIS benchmark for your provider, reviewed by hand to cut the noise.",
        out: "A prioritised list, not a raw scanner dump",
      },
      {
        title: "Trace attack paths",
        body: "How an exposed resource or a leaked key leads to sensitive data or admin rights.",
        out: "The paths that matter, step by step",
      },
      {
        title: "Fix and retest",
        body: "Fixes in your provider's terms, then a check that each one holds.",
        out: "Report and retest report",
      },
    ],
    outcomes: [
      "A prioritised list of misconfigurations that actually matter",
      "The attack paths between them, written out step by step",
      "Fixes in your provider's own terms",
      "A retest confirming the changes",
    ],
    industries: ["saas", "fintech", "banking", "healthcare"],
    faq: [
      {
        q: "What access do you need?",
        a: "A read-only role, for example SecurityAudit and ViewOnlyAccess on AWS. If you'd like attack paths demonstrated, we agree a limited test identity in writing first.",
      },
      {
        q: "Which clouds?",
        a: "AWS, Azure and GCP, including multi-account and multi-cloud setups.",
      },
      {
        q: "Will it affect production?",
        a: "The review is read-only. Any active testing is limited to what you approve, in agreed windows.",
      },
    ],
  },
  {
    slug: "ransomware-readiness",
    name: "Ransomware readiness",
    short: "Ransomware readiness",
    title: "Find out how far ransomware would get",
    summary:
      "An assumed-breach test of how far an attacker gets from one compromised laptop, and which fixes would stop them, before a ransomware crew tests it for you.",
    triggers: [
      "Your board or your cyber insurer is asking how exposed you are to ransomware",
      "You run Active Directory and it has never been tested",
      "Your VPN or firewall faces the internet and you're not sure it's patched",
    ],
    challenges: [
      {
        title: "One foothold is enough",
        body: "A phishing email or an unpatched VPN puts an attacker on your network. What happens next decides the damage.",
      },
      {
        title: "Active Directory is the target",
        body: "Control of the domain means every machine can be encrypted at once.",
      },
      {
        title: "Backups need protecting too",
        body: "Attackers go after backups and management consoles before they encrypt anything.",
      },
    ],
    plan: [
      { slug: "external-network", role: "VPNs, firewalls and remote access: the usual way in." },
      { slug: "internal-network-ad", role: "From one foothold to domain admin, step by step." },
      { slug: "cloud", role: "Cloud accounts and backups attackers go after." },
    ],
    steps: [
      {
        title: "Check the edge",
        body: "Internet-facing VPNs, firewalls and remote access tested against known-exploited vulnerabilities.",
        out: "The ways in, if there are any",
      },
      {
        title: "Start from a foothold",
        body: "A standard user on a standard machine, like an attacker after a successful phish.",
        out: "A realistic starting point",
      },
      {
        title: "Map and walk the paths",
        body: "Active Directory graphed into paths to domain admin and to your backups, then walked carefully.",
        out: "Attack paths, step by step",
      },
      {
        title: "Cut the shortest paths",
        body: "A short list of fixes that close the most paths, then a retest to confirm they hold.",
        out: "Report and retest report",
      },
    ],
    outcomes: [
      "The attack paths from one laptop to domain admin, written out step by step",
      "A short list of fixes that cut the most paths",
      "Evidence your board and insurer can understand",
      "A retest confirming the paths are closed",
    ],
    industries: ["banking", "healthcare", "fintech"],
    faq: [
      {
        q: "Will you actually deploy ransomware?",
        a: "No. We show how far an attacker could get, with evidence, without encrypting, deleting or touching business data.",
      },
      {
        q: "Will testing lock out accounts?",
        a: "We read your lockout policy first and keep any password guessing well below it.",
      },
      {
        q: "Do you need to be on site?",
        a: "No. We can test remotely through a VPN or a test machine you place on the network. On-site testing in Bengaluru is possible too.",
      },
    ],
  },
];

export const useCaseBySlug = (slug: string) => useCases.find((u) => u.slug === slug);
