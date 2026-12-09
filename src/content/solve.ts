// The three problems we solve, at /solve/<slug>, and the "problems we solve" section on the
// home page. These are the customer's problems, not our services: the services are the answer.
//
// The Unseen / Unproven / Unfixed framing is the same one product.ts uses for HashVault CTEM,
// deliberately. The problems don't change; what changes is that CTEM will work on them
// continuously. Each page says plainly what we do about it TODAY, and marks anything CTEM as
// in development. Same rule as everywhere: no claim we can't back up.
import { aiRisk, testingSaves, threat, type Stat } from "./evidence";

type Point = { title: string; body: string };
type QA = { q: string; a: string };

export type Solve = {
  slug: string;
  /** Long label, for the footer and menus. */
  name: string;
  /** Short label, for chips and breadcrumbs. */
  short: string;
  /** Unseen / Unproven / Unfixed. */
  kicker: string;
  title: string;
  summary: string;
  /** The problem stated as the customer would, for the home page block. */
  problem: string;
  /** The verb that answers this problem, and one line of what we do about it today.
      Drawn from `today`: never a new claim. */
  answer: { verb: string; line: string };
  /** Why it stays broken, even for teams that are trying. */
  whyItPersists: readonly Point[];
  /** What we do about it today. Nothing here may depend on CTEM. */
  today: readonly { title: string; body: string; out: string }[];
  /** The services that answer it, and the part each plays. */
  plan: readonly { slug: string; role: string }[];
  /** What you receive. Only things that are in every engagement. */
  proof: readonly string[];
  /** What HashVault CTEM will add. Always in-development language. */
  later: { body: string; points: readonly string[] };
  /** Cited figures for this problem. Empty is honest; never invent one. */
  evidence: readonly Stat[];
  /** Related use cases. Cross-linked, never duplicated: those are "when", these are "what". */
  useCases: readonly string[];
  faq: readonly QA[];
};

export const solves: readonly Solve[] = [
  {
    slug: "ai-exposure",
    name: "AI and MCP exposure",
    short: "AI exposure",
    kicker: "Unseen",
    title: "The AI you shipped is the part nobody has tested",
    summary:
      "Chatbots, copilots, agents and MCP servers reached production faster than anyone could test them. They take instructions from whoever can reach them, and many can act on your systems.",
    problem:
      "Your teams shipped AI features this year. Nobody tested them the way an attacker would, your existing pentest scope never mentioned them, and the scanners you run don't look at a model server or an MCP endpoint at all.",
    answer: {
      verb: "Find",
      line: "We map what the AI can actually reach: the system prompt, the tools, the retrieval sources and the integrations.",
    },
    whyItPersists: [
      {
        title: "The model is a new kind of user",
        body: "Anything that reaches the context window reads as an instruction: a support ticket, an uploaded PDF, a web page the agent fetched. There's no input field to validate.",
      },
      {
        title: "Scanners don't look there",
        body: "Model servers and agent builders go live on odd ports, often behind a reverse proxy. A web scanner pointed at your main domain never sees them, so they never reach a report.",
      },
      {
        title: "It shipped outside security",
        body: "AI features are built by product teams against a deadline. By the time security hears about an agent, it already has tools that read and change real data.",
      },
    ],
    today: [
      {
        title: "Map what the AI can reach",
        body: "We start from the system prompt, the tools, the retrieval sources and the integrations: what the model is told, what it can call and whose data it can see.",
        out: "An inventory of the AI's real reach",
      },
      {
        title: "Attack the model as a user would",
        body: "Direct and indirect prompt injection, jailbreaks, and instructions hidden in the documents and pages your pipeline ingests.",
        out: "Injections that work, with the exact input",
      },
      {
        title: "Push on the tools and the data",
        body: "Whether an agent can be talked into calling a tool it shouldn't, whether retrieval returns documents the user was never meant to see, and whether your MCP servers ask for authentication.",
        out: "Proven over-reach, scoped to real impact",
      },
      {
        title: "Report and retest",
        body: "Each issue comes with the prompt or request that caused it, the business impact and a fix. We retest free within 90 days.",
        out: "A report your AI team can act on",
      },
    ],
    plan: [
      {
        slug: "ai-llm-mcp",
        role: "The models, agents, RAG pipelines and MCP servers themselves.",
      },
      {
        slug: "api",
        role: "The APIs an agent calls, tested as the agent and as an attacker.",
      },
      {
        slug: "web-application",
        role: "The product the AI feature sits inside.",
      },
    ],
    proof: [
      "The exact prompt or request that caused each failure",
      "What the model or agent did with it, captured during testing",
      "Impact in plain words: what data moved, what action ran",
      "A fix written for your stack, and a test to confirm it",
    ],
    later: {
      body: "HashVault CTEM, which we're building, will watch for AI you didn't know was exposed: model servers, agent builders and MCP endpoints found on any port, then safely proven and traced back to the team that launched them. Design-partner pilots from mid-2027.",
      points: [
        "Discovery across all 65,535 ports, not just the web ones",
        "Fingerprints for model servers and MCP endpoints",
        "A safe check for unauthenticated tool listings",
      ],
    },
    evidence: aiRisk,
    useCases: ["ai-features", "enterprise-deals"],
    faq: [
      {
        q: "We use a third-party model like OpenAI or Claude. Is there anything to test?",
        a: "Yes, and it's usually where the problems are. The model provider secures the model; you own the system prompt, the tools you gave it, the documents it retrieves and the actions it can take. That's the part an attacker reaches, and that's what we test.",
      },
      {
        q: "Can you test an agent without it doing something real?",
        a: "We agree the boundary before testing. Where an action can't be safely triggered, we prove the agent can be made to attempt it and stop there, which is enough to evidence the finding without the consequence.",
      },
      {
        q: "Do you test MCP servers?",
        a: "Yes, both the ones you publish and the third-party ones you connect to: authentication, what the tool list exposes, and what an injected instruction can make those tools do.",
      },
    ],
  },
  {
    slug: "exploitability",
    name: "Findings you can't act on",
    short: "Exploitability",
    kicker: "Unproven",
    title: "A list of findings is not an answer",
    summary:
      "Scanners flag versions and banners, not exploitability. The work of deciding what's real, what's noise and what actually chains falls on your team.",
    problem:
      "You have a report with hundreds of findings and no way to tell which ones an attacker can actually use. Your team spends its week confirming what a tool only suspected, and the path that really gets in is made of three findings it rated low.",
    answer: {
      verb: "Prove",
      line: "Every lead is reproduced by hand and chained, so what reaches you is the path an attacker can walk, not a list of maybes.",
    },
    whyItPersists: [
      {
        title: "A version is not a vulnerability",
        body: "Most alerts come from a banner. The software may be patched, the feature unused, or the path unreachable. The tool can't tell, so it flags it and moves on.",
      },
      {
        title: "Severity isn't your risk",
        body: "A score describes the issue in general, not what it means on your system. A medium on an internet-facing login can matter far more than a high on an internal box nobody can reach.",
      },
      {
        title: "The real path is made of lows",
        body: "Attackers chain. A small information leak, a sequential ID and a missing rate limit are three minor findings on a list, and one clean route to customer data in practice.",
      },
    ],
    today: [
      {
        title: "Automate the breadth",
        body: "We use automation to cover the whole surface and raise leads quickly: endpoints, parameters, roles, versions and misconfigurations.",
        out: "Coverage without guesswork",
      },
      {
        title: "Prove each lead by hand",
        body: "An analyst reproduces every lead. What can't be reproduced doesn't become a finding, so false positives never reach your report.",
        out: "Only findings that are real",
      },
      {
        title: "Chain what connects",
        body: "We work out how findings combine, then walk the chain end to end and record it as the path an attacker would take.",
        out: "The attack path, start to finish",
      },
      {
        title: "Score and evidence it",
        body: "CVSS v4.0 with the vector, the exact requests and responses that demonstrate it, and the business impact in plain words.",
        out: "A finding that stands up to scrutiny",
      },
    ],
    plan: [
      { slug: "web-application", role: "Applications, tested role by role." },
      {
        slug: "api",
        role: "The APIs behind them, where object-level flaws live.",
      },
      {
        slug: "external-network",
        role: "Everything you expose to the internet.",
      },
      { slug: "cloud", role: "The accounts and permissions underneath." },
    ],
    proof: [
      "Every finding reproduced by an analyst before it reaches you",
      "The request and response that demonstrate it",
      "CVSS v4.0 score and vector on each one",
      "The attack path, where findings chain",
      "A free retest within 90 days",
    ],
    later: {
      body: "HashVault CTEM, which we're building, will run safety-classed chain checks continuously between tests, so a change that opens a path is proven in days rather than at the next engagement. Design-partner pilots from mid-2027.",
      points: [
        "Confirmation levels: inferred, verified-safe, proven",
        "Ranked by what's proven and by CISA's Known Exploited Vulnerabilities list",
        "Exploitation, data download and state change blocked in code",
      ],
    },
    evidence: [threat[1]!, testingSaves],
    useCases: ["pre-launch", "enterprise-deals", "ransomware-readiness"],
    faq: [
      {
        q: "We already run a scanner. What does this add?",
        a: "A scanner tells you what might be wrong. We tell you what is wrong, what an attacker does with it, and what to fix first. We use automation too, for coverage, then verify everything by hand before it reaches your report.",
      },
      {
        q: "How do you avoid false positives?",
        a: "Nothing becomes a finding until an analyst has reproduced it and captured the evidence. If we can't reproduce it, it isn't in the report.",
      },
      {
        q: "What if you prove something critical mid-test?",
        a: "You hear about it the same day, with enough detail to start fixing, rather than waiting for the final report.",
      },
    ],
  },
  {
    slug: "remediation",
    name: "Fixes that never close",
    short: "Proving the fix",
    kicker: "Unfixed",
    title: "Finding it is half the job. Proving it's closed is the other half.",
    summary:
      "A report lands, the urgent work wins, and months later nobody can say which findings were actually fixed. Closure is what an auditor asks for, and it's the part most tests leave to you.",
    problem:
      "You paid for a test and got a PDF. Some fixes shipped, some stalled, and nobody re-checked any of them. When the auditor or the enterprise customer asks for evidence that the critical findings are closed, there's nothing to show them.",
    answer: {
      verb: "Fix and re-check",
      line: "Each finding ships with its own test, and we retest it by hand, free, within 90 days, so closure is a document rather than a claim.",
    },
    whyItPersists: [
      {
        title: "A report isn't a work plan",
        body: "Findings arrive as a document, not as work. They get copied into tickets by hand, lose their evidence on the way, and compete with the roadmap.",
      },
      {
        title: "A fix isn't proof of a fix",
        body: "Code that looks right can still leave the issue reachable by another route. Without someone re-testing the original path, closed means believed closed.",
      },
      {
        title: "Auditors ask for closure, not testing",
        body: "A test report shows what was wrong on one date. What's asked for is evidence that it isn't wrong now, and that's a different document.",
      },
    ],
    today: [
      {
        title: "Each finding ships with its own test",
        body: "Alongside the fix guidance, every finding carries a concrete check your developer can run to confirm their change worked, before they close the ticket.",
        out: "A fix your team can verify themselves",
      },
      {
        title: "You fix, on your timeline",
        body: "Critical issues reach you the same day we confirm them, so remediation can start while testing is still running.",
        out: "No waiting for the final report",
      },
      {
        title: "We retest, free, within 90 days",
        body: "We test each finding again by hand, along the same path that proved it, and record whether it's closed, partially fixed or still open.",
        out: "The real status of every finding",
      },
      {
        title: "Closure becomes a document",
        body: "A retest report states what was retested, on what date and with what result: the evidence an auditor or an enterprise buyer actually asks for.",
        out: "Retest report and attestation letter",
      },
    ],
    plan: [
      {
        slug: "web-application",
        role: "Retested along the same path that proved the finding.",
      },
      {
        slug: "api",
        role: "Every endpoint that carried an issue, re-checked role by role.",
      },
      {
        slug: "external-network",
        role: "Re-run against the perimeter after the fix.",
      },
    ],
    proof: [
      "A verification step on every finding, written for your developers",
      "A free retest within 90 days of the report",
      "A retest report with the closure status of each finding",
      "An attestation letter you can share with auditors and customers",
    ],
    later: {
      body: "HashVault CTEM, which we're building, will close the loop continuously: each exposure traced to the team that launched the system, sent where that team already works, and re-tested on demand so closure is evidence rather than a claim. Design-partner pilots from mid-2027.",
      points: [
        "The owning team named on every finding, with the attribution behind it",
        "Tickets and alerts in Jira, Linear, Slack or Microsoft Teams",
        "One-click retest that produces closure evidence",
      ],
    },
    evidence: [],
    useCases: ["audit-compliance", "enterprise-deals"],
    faq: [
      {
        q: "Is the retest really free?",
        a: "Yes, within 90 days of the report, for the findings in that engagement. It covers retesting what we found; new features or systems added since are a new scope.",
      },
      {
        q: "What's in the attestation letter?",
        a: "A short, shareable statement of what was tested, when, by whom and what the closure status is. It's written to be handed to an auditor or a customer without exposing the technical detail in the full report.",
      },
      {
        q: "What if a fix doesn't work?",
        a: "We record it as still open and tell you why, with the request that still succeeds. There's no advantage to us in marking something closed that isn't.",
      },
    ],
  },
];

export const solveBySlug = (slug: string) =>
  solves.find((s) => s.slug === slug);
