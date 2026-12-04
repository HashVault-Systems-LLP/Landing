// The long-form half of each industry page: an overview of the sector's exposure, the
// systems we test there, and how engagements run in that sector. Keyed by industry slug
// (see industries.ts). Describe method and scope only: no client names or results.

type Point = { title: string; body: string };

export type IndustryDetail = {
  headline: string;
  overview: readonly string[];
  systems: readonly Point[];
  approach: readonly Point[];
};

export const industryDetail: Record<string, IndustryDetail> = {
  banking: {
    headline: "Money and data, behind the same systems",
    overview: [
      "Banks, NBFCs and insurers run some of the most attacked systems in India: internet and mobile banking, payment integrations, partner APIs, and branch networks connected back to head office. Attackers want money or data, and both sit behind these systems.",
      "Testing a financial institution is also about evidence. RBI, SEBI and IRDAI frameworks expect periodic VAPT and timely closure, so the report has to show scope, method and fixes as clearly as it shows the findings.",
    ],
    systems: [
      { title: "Internet banking", body: "Login, OTP, beneficiary management, transfers and limits." },
      { title: "Mobile banking apps", body: "What the app stores and sends, and what the backend trusts it with." },
      { title: "Payment & partner APIs", body: "UPI, payment gateway, aggregator and fintech partner integrations." },
      { title: "Loan & insurance portals", body: "Onboarding, KYC uploads, policies and claims." },
      { title: "Branch & head-office networks", body: "Active Directory, segmentation, and the path from a branch PC to core systems." },
      { title: "Internet-facing edge", body: "VPNs, mail, remote access and forgotten hosts." },
    ],
    approach: [
      { title: "UAT first, production carefully", body: "Deep testing in UAT, then a lighter, agreed pass in production." },
      { title: "Approval workflows tested", body: "Test accounts for maker and checker roles, to see whether an approval can be skipped." },
      { title: "Around your calendar", body: "Production windows planned around change freezes and month-end." },
      { title: "Closure evidence", body: "Retest reports that show auditors every finding closed." },
    ],
  },
  fintech: {
    headline: "Where money moves, logic bugs cost the most",
    overview: [
      "Fintech and payments companies move money through APIs: between apps, merchants, partner banks and payment networks. A logic flaw or a missing authorisation check is worth real money to an attacker, and it rarely looks like a classic vulnerability.",
      "The serious bugs live in flows: top-ups, refunds, payouts, coupons, KYC and callbacks. We test those flows end to end, in sandbox or UAT, with test cards and gateway test modes.",
    ],
    systems: [
      { title: "Checkout & payments", body: "Order totals, payment status and the callbacks that confirm them." },
      { title: "Wallets & balances", body: "Top-ups, transfers, refunds and the race conditions between them." },
      { title: "Payout & merchant APIs", body: "Bank account changes, settlements and merchant permissions." },
      { title: "Lending apps", body: "Onboarding, KYC, credit limits and disbursal." },
      { title: "Webhooks & callbacks", body: "Whether payment and partner notifications are verified before they're trusted." },
      { title: "Cloud & data stores", body: "Where card, KYC and transaction data lives, and who can reach it." },
    ],
    approach: [
      { title: "Sandbox and test cards", body: "Payment flows tested without real money, using gateway test modes." },
      { title: "Race conditions", body: "Concurrent requests against balances, limits and coupons." },
      { title: "Partner by partner", body: "Partner-facing APIs tested with each partner type's own credentials." },
      { title: "PCI scope, when it applies", body: "Segmentation and cardholder-data environment testing as PCI DSS 11.4 describes." },
    ],
  },
  healthcare: {
    headline: "Protect the records, and keep care running",
    overview: [
      "Hospitals and health-tech companies hold data that can't be reissued once it leaks, and run systems patients depend on. That makes the sector a steady target for data theft and ransomware alike.",
      "Testing here has to protect care as well as data. We plan around clinical systems, prefer staging with synthetic records, and prove access with the minimum data needed.",
    ],
    systems: [
      { title: "Patient portals & lab reports", body: "Records, reports and download links, and whether IDs can be guessed." },
      { title: "Telemedicine apps", body: "Consultations, prescriptions and what the app keeps on the phone." },
      { title: "Hospital web systems", body: "Web interfaces to HIS, billing, pharmacy and appointment systems." },
      { title: "Health-data integrations", body: "Links to ABDM, labs, insurers and TPAs." },
      { title: "Hospital networks", body: "Active Directory and segmentation between clinical and office systems." },
      { title: "AI in care", body: "AI scribes, symptom checkers and patient chatbots." },
    ],
    approach: [
      { title: "Synthetic data first", body: "Staging with synthetic patient records wherever possible." },
      { title: "Clinical systems protected", body: "Fragile systems excluded or only observed, with your team on call throughout." },
      { title: "Minimum-data proof", body: "Access proven with the least data needed. Records are never downloaded." },
      { title: "Off-peak windows", body: "Testing timed around OPD hours and critical care." },
    ],
  },
  saas: {
    headline: "One product, every customer's data",
    overview: [
      "SaaS companies get asked for a pentest constantly: by SOC 2 and ISO 27001 auditors, by enterprise customers' security questionnaires, and by partners. The test has to satisfy them and still be useful to the engineers who fix things.",
      "In a multi-tenant product, the most important question is whether one customer can reach another's data. We test tenant isolation across the app, the API and the cloud setup behind them.",
    ],
    systems: [
      { title: "The product", body: "The app your customers log into, tested as every role." },
      { title: "Public & internal APIs", body: "Including the endpoints only integrations and mobile clients call." },
      { title: "Tenant isolation", body: "Whether any request lets one customer reach another's data." },
      { title: "Admin & support tools", body: "Internal consoles that can see every customer's data." },
      { title: "Cloud & CI/CD", body: "IAM, exposed resources, and the pipelines that deploy your code." },
      { title: "AI features & MCP", body: "Copilots, agents, RAG search and MCP integrations." },
    ],
    approach: [
      { title: "Two tenants, minimum", body: "Test accounts in at least two tenants, so isolation can actually be tested." },
      { title: "Scoped to what changed", body: "Repeat tests focus on what shipped since the last one." },
      { title: "A summary you can share", body: "An executive summary written for customers, separate from the technical report." },
      { title: "Fixes in your stack's terms", body: "Fix guidance your engineers can act on, with a test to confirm each fix." },
    ],
  },
};

export const industryDetailFor = (slug: string) => {
  const d = industryDetail[slug];
  if (!d) throw new Error(`No industry detail for "${slug}"`);
  return d;
};
