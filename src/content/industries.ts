// Industry (use case) pages at /industries/<slug>. Each one maps our services to the
// industry's threats and to the regulations its auditors check. Compliance rows say what
// our testing gives you as evidence; they never claim a test makes anyone compliant.
// Check regulation names and clauses before changing them.

type Point = { title: string; body: string };
type QA = { q: string; a: string };

export type Industry = {
  slug: string;
  name: string;
  short: string;
  title: string;
  summary: string;
  /** Regulations and frameworks named in the hero. */
  frameworks: readonly string[];
  threats: readonly Point[];
  /** Which services apply, and why each matters for this industry. */
  services: readonly { slug: string; why: string }[];
  compliance: readonly { standard: string; asks: string; helps: string }[];
  faq: readonly QA[];
};

// Said once wherever a regulator may require a formal audit by an empanelled auditor.
export const auditNote =
  "Where a regulator requires an audit by a CERT-In-empanelled auditor, our testing complements that audit. It doesn't replace it.";

export const industries: readonly Industry[] = [
  {
    slug: "banking",
    name: "Banks, NBFCs & insurance",
    short: "Banks & NBFCs",
    title: "Security testing for banks, NBFCs and insurers",
    summary:
      "Internet banking, mobile apps, partner APIs and the branch networks behind them, tested the way attackers go after financial institutions, with reports your auditors can review.",
    frameworks: ["RBI", "SEBI CSCRF", "IRDAI", "PCI DSS", "DPDP Act"],
    threats: [
      {
        title: "Account takeover",
        body: "Weak OTP handling, session flaws and credential stuffing turn straight into financial loss.",
      },
      {
        title: "Transaction abuse",
        body: "Logic flaws in transfers, limits and beneficiary management are worth real money to an attacker.",
      },
      {
        title: "Partners and APIs",
        body: "Fintech partners, aggregators and vendors connect through APIs that widen your attack surface.",
      },
      {
        title: "Ransomware from the inside",
        body: "One compromised branch machine and weak Active Directory controls can stop core operations.",
      },
    ],
    services: [
      {
        slug: "web-application",
        why: "Internet banking, customer portals and internal web applications.",
      },
      {
        slug: "mobile-application",
        why: "Mobile banking and insurance apps, on device and against their backend.",
      },
      {
        slug: "api",
        why: "Partner, payment and data-sharing APIs, tested role by role.",
      },
      {
        slug: "internal-network-ad",
        why: "Branch and head-office networks, Active Directory and segmentation.",
      },
      {
        slug: "external-network",
        why: "VPNs, mail and everything else exposed to the internet.",
      },
      {
        slug: "ai-llm-mcp",
        why: "Customer chatbots and internal AI assistants.",
      },
    ],
    compliance: [
      {
        standard:
          "RBI Master Direction on IT Governance, Risk, Controls and Assurance Practices (2023)",
        asks: "Periodic vulnerability assessment and penetration testing of IT systems, with findings remediated in time.",
        helps:
          "Independent VAPT with CVSS-rated findings, fix guidance and a retest report as closure evidence.",
      },
      {
        standard: "SEBI Cybersecurity and Cyber Resilience Framework (CSCRF)",
        asks: "Regular VAPT of critical systems, with findings closed within set timelines.",
        helps:
          "Testing before and between formal audit cycles, so issues are found and fixed early.",
      },
      {
        standard: "IRDAI Information and Cyber Security Guidelines (2023)",
        asks: "Regular vulnerability assessment and penetration testing of insurers' applications and infrastructure.",
        helps:
          "Application, network and cloud testing with evidence of every fix.",
      },
      {
        standard: "PCI DSS v4.0.1, requirement 11.4",
        asks: "External and internal penetration testing at least every 12 months and after significant changes, including segmentation checks.",
        helps:
          "External, internal, application and segmentation testing, with retest evidence.",
      },
      {
        standard: "Digital Personal Data Protection Act, 2023",
        asks: "Reasonable security safeguards to prevent personal data breaches.",
        helps:
          "Evidence that systems handling personal data were tested and the issues fixed.",
      },
    ],
    faq: [
      {
        q: "Can our auditors use your report?",
        a: `Our reports include scope, method, CVSS-rated findings, evidence and closure status, which is what audit reviews look for. ${auditNote}`,
      },
      {
        q: "Can you test production banking systems?",
        a: "Yes, in agreed windows and non-destructively. Many banks prefer deep testing in UAT and a lighter pass in production. We'll suggest a split during scoping.",
      },
      {
        q: "Do you sign an NDA?",
        a: "Yes, before you share any scope details. Reports go only to the people you name.",
      },
    ],
  },
  {
    slug: "fintech",
    name: "Fintech & payments",
    short: "Fintech & payments",
    title: "Security testing for fintech and payment companies",
    summary:
      "Payment flows, wallets, lending apps and the APIs between you, your partner banks and your customers, tested for the bugs that move money.",
    frameworks: [
      "PCI DSS",
      "RBI PA guidelines",
      "DPDP Act",
      "SOC 2",
      "ISO 27001",
    ],
    threats: [
      {
        title: "Logic that moves money",
        body: "Race conditions in wallet top-ups, coupon abuse and prices set on the client cost money directly.",
      },
      {
        title: "Callbacks nobody verifies",
        body: "Payment callbacks and webhooks that aren't verified let attackers mark unpaid orders as paid.",
      },
      {
        title: "API-first means API-exposed",
        body: "Merchant, partner and payout APIs carry the sensitive operations, and authorisation has to hold on every one.",
      },
      {
        title: "Secrets in apps and code",
        body: "A payment gateway key in a mobile app or front-end bundle hands an attacker your merchant account.",
      },
    ],
    services: [
      {
        slug: "api",
        why: "Payment, payout, merchant and partner APIs.",
      },
      {
        slug: "mobile-application",
        why: "Wallet, lending and payments apps, including what they store and send.",
      },
      {
        slug: "web-application",
        why: "Checkout, merchant dashboards and admin consoles.",
      },
      {
        slug: "cloud",
        why: "The cloud accounts that hold card, KYC and transaction data.",
      },
      {
        slug: "external-network",
        why: "Everything you expose to the internet, beyond the product itself.",
      },
    ],
    compliance: [
      {
        standard: "PCI DSS v4.0.1, requirement 11.4",
        asks: "External and internal penetration testing at least every 12 months and after significant changes, including segmentation checks.",
        helps:
          "External, internal, application and segmentation testing, with retest evidence for your QSA.",
      },
      {
        standard: "RBI guidelines for payment aggregators and gateways",
        asks: "Baseline technology and security controls, including regular security testing of systems and applications.",
        helps:
          "Application, API and infrastructure testing with documented closure of every finding.",
      },
      {
        standard: "Digital Personal Data Protection Act, 2023",
        asks: "Reasonable security safeguards to prevent personal data breaches.",
        helps:
          "Evidence that systems holding KYC and personal data were tested and the issues fixed.",
      },
      {
        standard: "SOC 2 (CC7.1) and ISO 27001:2022 (A.8.8)",
        asks: "Evidence that technical vulnerabilities are identified, evaluated and addressed.",
        helps:
          "A dated, independent penetration test report and retest, ready for your auditor.",
      },
    ],
    faq: [
      {
        q: "Can you test payment flows without real money?",
        a: "Yes. We work in sandbox or UAT with test cards and gateway test modes. If something can only be tested in production, we agree limits with you first.",
      },
      {
        q: "Do you do PCI DSS penetration testing?",
        a: "We run the testing PCI DSS 11.4 describes: external, internal, application and segmentation. Your QSA decides how it's used in your assessment.",
      },
      {
        q: "We're an early-stage startup. Is this overkill?",
        a: "A focused web app and API test is usually enough for a first round, and it answers the security questions partner banks and enterprise customers ask.",
      },
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare & health-tech",
    short: "Healthcare",
    title: "Security testing for hospitals and health-tech",
    summary:
      "Patient portals, telemedicine apps, hospital networks and the integrations between them, tested so patient records stay private and care keeps running.",
    frameworks: ["DPDP Act", "ABDM", "HIPAA", "ISO 27001"],
    threats: [
      {
        title: "Health records are valuable",
        body: "Medical records sell for more than card data, and they can't be reissued once they leak.",
      },
      {
        title: "Ransomware stops care",
        body: "When ransomware spreads through a flat hospital network, appointments, labs and billing go down with it.",
      },
      {
        title: "Records exposed one ID at a time",
        body: "Patient portals and lab-report links with guessable IDs leak records to anyone who changes a number.",
      },
      {
        title: "Legacy and connected systems",
        body: "Imaging systems, lab equipment and old Windows machines are hard to patch and often reachable.",
      },
    ],
    services: [
      {
        slug: "web-application",
        why: "Patient portals, appointment booking and lab-report systems.",
      },
      {
        slug: "mobile-application",
        why: "Telemedicine and patient apps.",
      },
      {
        slug: "api",
        why: "Integrations with labs, insurers, pharmacies and health-record networks.",
      },
      {
        slug: "internal-network-ad",
        why: "Hospital networks, Active Directory and segmentation of clinical systems.",
      },
      {
        slug: "ai-llm-mcp",
        why: "AI scribes, symptom checkers and patient chatbots.",
      },
    ],
    compliance: [
      {
        standard: "Digital Personal Data Protection Act, 2023",
        asks: "Reasonable security safeguards to prevent personal data breaches, including health data.",
        helps:
          "Evidence that systems holding patient data were tested and the issues fixed.",
      },
      {
        standard: "Ayushman Bharat Digital Mission (ABDM)",
        asks: "Applications that integrate with ABDM are expected to follow its security and health data management policies.",
        helps:
          "Testing of the systems that store and exchange health records, with closure evidence.",
      },
      {
        standard: "HIPAA Security Rule, 45 CFR 164.308",
        asks: "Regular risk analysis and periodic evaluation of technical safeguards, for organisations handling US patient data.",
        helps:
          "Penetration testing as technical evidence for your risk analysis and evaluation.",
      },
      {
        standard: "ISO 27001:2022, A.8.8",
        asks: "Technical vulnerabilities identified, evaluated and addressed.",
        helps: "An independent test report and retest your auditor can sample.",
      },
    ],
    faq: [
      {
        q: "Can you test without touching patient data?",
        a: "Yes. We prefer staging with synthetic records. When production is in scope, we prove access with the minimum data needed and never download records.",
      },
      {
        q: "Will testing disrupt clinical systems?",
        a: "We plan around it: clinical networks are tested in agreed windows, fragile systems are excluded or only observed, and someone from your team is on call throughout.",
      },
      {
        q: "We handle US patient data. Does this help with HIPAA?",
        a: "A penetration test is one piece of evidence for a HIPAA risk analysis. We test and report; your compliance team decides how it fits.",
      },
    ],
  },
  {
    slug: "saas",
    name: "SaaS & startups",
    short: "SaaS & startups",
    title: "Security testing for SaaS companies and startups",
    summary:
      "The pentest your SOC 2 auditor, enterprise customers and security questionnaires ask for, scoped to what you've actually built and useful to your engineers.",
    frameworks: ["SOC 2", "ISO 27001", "DPDP Act", "GDPR"],
    threats: [
      {
        title: "Tenant isolation",
        body: "In a multi-tenant product, one missing check lets a customer read another customer's data.",
      },
      {
        title: "Weekly releases",
        body: "New endpoints ship every sprint, and access control quietly drifts.",
      },
      {
        title: "Young cloud setups",
        body: "Leaked keys, over-privileged roles and exposed build servers are common in fast-growing infrastructure.",
      },
      {
        title: "AI features shipped in a sprint",
        body: "LLM features and MCP integrations rarely get a threat model before launch.",
      },
    ],
    services: [
      {
        slug: "web-application",
        why: "The product your customers log into.",
      },
      {
        slug: "api",
        why: "Your public and internal APIs, including tenant isolation.",
      },
      {
        slug: "cloud",
        why: "AWS, Azure or GCP accounts, IAM and CI/CD.",
      },
      {
        slug: "ai-llm-mcp",
        why: "Copilots, agents, RAG and MCP integrations.",
      },
    ],
    compliance: [
      {
        standard: "SOC 2 (CC7.1)",
        asks: "Evidence that vulnerabilities are identified and remediated, usually including an annual penetration test.",
        helps:
          "An independent test report and a retest report your auditor can sample.",
      },
      {
        standard: "ISO 27001:2022, A.8.8",
        asks: "Technical vulnerabilities identified, evaluated and addressed.",
        helps: "Dated test and retest evidence for the control.",
      },
      {
        standard: "GDPR Article 32 and the DPDP Act, 2023",
        asks: "Security measures appropriate to the risk, and a process for regularly testing them.",
        helps:
          "Regular, documented testing of the systems that process personal data.",
      },
      {
        standard: "Customer security questionnaires",
        asks: "A recent third-party penetration test, usually from the last 12 months.",
        helps:
          "An executive summary you can share with customers under NDA, separate from the full technical report.",
      },
    ],
    faq: [
      {
        q: "We need a pentest for SOC 2 soon. Can you help?",
        a: "Usually, yes. A focused web app and API test runs in days. Tell us your audit date when you request a quote.",
      },
      {
        q: "What should we test first?",
        a: "The product your customers log into and the API behind it. Add cloud once production data lives there.",
      },
      {
        q: "What can we show customers?",
        a: "The executive summary: scope, dates, overall risk and closure status, without the technical detail.",
      },
    ],
  },
];

export const industryBySlug = (slug: string) =>
  industries.find((i) => i.slug === slug);
