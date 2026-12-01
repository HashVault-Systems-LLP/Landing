// Every cited number on the site lives here, with its source. Each figure was checked
// against the publisher's own page or document on 2026-11-24. Don't add a number without
// a primary source, and don't round or reword one into a stronger claim.

export type Stat = {
  value: string;
  claim: string;
  source: { publisher: string; title: string; url: string };
};

const ibmIndia2026 = {
  publisher: "IBM",
  title: "Cost of a Data Breach Report 2026, India",
  url: "https://in.newsroom.ibm.com/India-Records-its-Highest-Average-Cost-of-a-Data-Breach-2026",
};

// Home page threat band.
export const threat: readonly Stat[] = [
  {
    value: "₹25.5 crore",
    claim: "The average cost of a data breach in India in 2026, the highest on record.",
    source: ibmIndia2026,
  },
  {
    value: "31%",
    claim: "Of breaches now start with an exploited software vulnerability, the most common way attackers get in.",
    source: {
      publisher: "Verizon",
      title: "2026 Data Breach Investigations Report",
      url: "https://www.verizon.com/business/resources/reports/dbir/",
    },
  },
  {
    value: "₹250 crore",
    claim: "The maximum penalty under the DPDP Act for failing to take reasonable security safeguards against a personal data breach. The DPDP Rules, notified in November 2025, give organisations 18 months to comply.",
    source: {
      publisher: "Press Information Bureau",
      title: "Digital Personal Data Protection Rules, 2025",
      url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf",
    },
  },
  {
    value: "6 hours",
    claim: "To report a cyber incident to CERT-In after noticing it. Data breaches and attacks on AI systems are on the list.",
    source: {
      publisher: "CERT-In",
      title: "Directions under section 70B(6) of the IT Act, 28 April 2022",
      url: "https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf",
    },
  },
];

// Why testing pays for itself.
export const testingSaves: Stat = {
  value: "₹2.47 crore",
  claim: "The average saving in breach costs for organisations in India that use offensive security testing, such as penetration testing and red teaming. It was the largest cost reducer in the study.",
  source: ibmIndia2026,
};

// AI as an attack surface.
export const aiRisk: readonly Stat[] = [
  {
    value: "Over 20%",
    claim: "Of organisations reported a breach that targeted their AI models or applications.",
    source: {
      publisher: "IBM",
      title: "Cost of a Data Breach Report 2026",
      url: "https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average",
    },
  },
  {
    value: "12,520",
    claim: "MCP servers reachable from the internet in April 2026. The protocol doesn't require authentication by default.",
    source: {
      publisher: "Censys",
      title: "MCP servers on the internet",
      url: "https://censys.com/blog/mcp-servers-on-the-internet/",
    },
  },
];
