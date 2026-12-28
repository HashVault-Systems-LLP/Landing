// Services copy. Standards are public methodologies we align testing to; claims about
// clients, certifications or empanelment belong here only once they can be backed up.
// Each service has its own page at /services/<slug>, with a sample report from
// public/reports (fictitious organisation, data and evidence).

export const hero = {
  title: "Penetration testing, powered by AI",
  lead: "AI agents try thousands of ways into your system. Our analysts prove which ones are real, show you how to close them, and test again.",
  note: "One project, one report and one free retest.",
} as const;

type Point = { title: string; body: string };
type QA = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  short: string;
  /** The heading of its own page. */
  title: string;
  /** Its row on /services: what it is in everyday words, and the question the test answers. */
  label: string;
  line: string;
  summary: string;
  /** Who does what in this test: the AI agents, then our analysts. */
  ai: string;
  people: string;
  /** Why an organisation needs this test. */
  why: readonly Point[];
  standards: readonly string[];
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
    title: "Web application penetration testing",
    label: "Websites and web apps",
    line: "Can someone get in without a password, or read another customer's orders?",
    summary:
      "We test your website or web app as an outsider, then as each kind of customer who can log in, from the login page to the rules only a person would think to break.",
    ai: "Map every page and form, then try thousands of inputs in each, as every kind of user.",
    people: "Look for what breaks the rules of your business: prices, refunds, other people's orders.",
    why: [
      {
        title: "Your app is the front door",
        body: "Login, checkout and account pages are online around the clock, and they're the first thing an attacker looks at.",
      },
      {
        title: "Scanners miss the logic",
        body: "A scanner spots a missing setting. It won't notice that changing an order number shows someone else's invoice.",
      },
      {
        title: "Audits and customers ask for it",
        body: "ISO 27001, SOC 2, PCI DSS and the security questionnaires big customers send all expect an independent test.",
      },
    ],
    standards: ["OWASP Top 10", "OWASP WSTG", "OWASP ASVS", "CVSS"],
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
    title: "API penetration testing",
    label: "APIs",
    line: "The links your apps and partners use to swap data. Who does each one let in?",
    summary:
      "An API is how your apps and partners swap data. We test yours, REST or GraphQL, the way an attacker would use it: record by record, user by user, with the documentation and without it.",
    ai: "List every request the API answers, documented or not, and ask each one for records it should refuse.",
    people: "Work out which answers are a real leak, and how far the first one leads.",
    why: [
      {
        title: "APIs carry the data",
        body: "Your website, mobile app and partners all talk to the same APIs. Each one is a way into your data.",
      },
      {
        title: "One missing check is enough",
        body: "Every request has to check who is asking, and for what. One that doesn't is enough, and scanners miss it because the answer looks normal.",
      },
      {
        title: "Old versions stay online",
        body: "Old versions, test routes and undocumented features outlive the apps that used them.",
      },
    ],
    standards: ["OWASP API Security Top 10", "OWASP ASVS", "CVSS"],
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
    title: "Mobile app penetration testing",
    label: "Mobile apps",
    line: "What does your Android or iOS app give away once it is on an attacker's phone?",
    summary:
      "Android and iOS apps, tested on the device: what the app keeps, what it sends, and what your servers trust it to do.",
    ai: "Take the app apart and search it for keys, addresses and stored data.",
    people: "Run it on a real device, change what it tells your servers, and see what they accept.",
    why: [
      {
        title: "Your app ships to attackers",
        body: "Anyone can download your app and take it apart. Keys, addresses and logic inside it are effectively public.",
      },
      {
        title: "The phone can't be trusted",
        body: "On an unlocked (rooted or jailbroken) phone, any check the app makes by itself can be switched off.",
      },
      {
        title: "Servers trust apps too much",
        body: "Prices and limits sent from the phone are a common source of serious bugs.",
      },
    ],
    standards: ["OWASP MASVS", "OWASP MASTG", "CVSS"],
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
    title: "External network penetration testing",
    label: "Servers on the internet",
    line: "What can an attacker reach from outside, forgotten servers included?",
    summary:
      "Everything of yours that the internet can reach, tested from the attacker's side: VPNs, firewalls, mail, remote logins, and the servers and web addresses nobody remembers.",
    ai: "Find the servers, web addresses and logins of yours that the internet can reach, and sort them by what looks weak.",
    people: "Prove which of them really open, without breaking anything.",
    why: [
      {
        title: "The outer gate is hit first",
        body: "VPNs and firewalls with weak spots attackers already use are one of the most common ways into a company.",
      },
      {
        title: "Your list is out of date",
        body: "Old web addresses, test servers and admin pages stay online long after anyone remembers them. Finding them is part of the job.",
      },
      {
        title: "One exposed service is enough",
        body: "An open remote desktop, a server with no login or a web address left pointing nowhere each give an attacker a start.",
      },
    ],
    standards: ["PTES", "NIST SP 800-115", "CIS Controls", "CVSS"],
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
        q: "How is this different from ArxContinuum?",
        a: "This is a point-in-time test by a practitioner. ArxContinuum, which we are building, will watch the same surface continuously between tests, prove what changes and route each fix to its owner.",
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
    title: "Internal network penetration testing",
    label: "Office network",
    line: "If one laptop is stolen, how far can the thief get? Covers Active Directory.",
    summary:
      "We start with one compromised laptop and find out how far an attacker gets, and how quickly they reach the master keys in Active Directory, the system that holds your staff logins.",
    ai: "Map the machines, accounts and permissions, and search for paths to the master keys.",
    people: "Walk the likeliest path the way an intruder would, one careful step at a time.",
    why: [
      {
        title: "Assume someone gets in",
        body: "A phishing email, a stolen laptop or an insider puts an attacker on your network. This test measures what happens next.",
      },
      {
        title: "Active Directory holds the keys",
        body: "It decides who can log in to what. Whoever controls it controls every computer and account you have.",
      },
      {
        title: "Open networks spread trouble",
        body: "With no walls inside the network, one infected computer can reach the servers and databases that matter.",
      },
    ],
    standards: ["PTES", "NIST SP 800-115", "MITRE ATT&CK", "CVSS"],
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
    title: "Cloud security assessment",
    label: "Cloud accounts",
    line: "What is open to the public in AWS, Azure or GCP, and who can change it?",
    summary:
      "We check how your AWS, Azure or GCP accounts are set up against established benchmarks, then show you which settings add up to a real way in.",
    ai: "Read the settings and permissions across your accounts, and look for combinations that open a door.",
    people: "Show which combinations lead to your data, and which are noise.",
    why: [
      {
        title: "Wrong settings cause most cloud breaches",
        body: "Public folders, accounts with too much access and open admin ports cause far more incidents than clever attacks.",
      },
      {
        title: "Permissions are hard to follow",
        body: "They combine in ways nobody intended, and a harmless-looking account can lead to full control.",
      },
      {
        title: "A long list isn't a priority list",
        body: "Automated checks return hundreds of results. We tell you which ones actually lead to a breach.",
      },
    ],
    standards: ["CIS Benchmarks", "AWS Well-Architected", "CSA CCM"],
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
    title: "AI, LLM and MCP penetration testing",
    label: "AI assistants",
    line: "Can someone talk your chatbot or AI agent into leaking data or giving refunds?",
    summary:
      "Chatbots, AI agents and the tools they are plugged into, tested for the failures that matter: hidden instructions, leaked data, and tools that do more than they should.",
    ai: "Send thousands of trick messages, worded in every way, to see what your AI gives away or does.",
    people: "Build the attacks that take more than one step, and prove what they reach.",
    why: [
      {
        title: "AI follows instructions from anywhere",
        body: "A review, an email or a web page your AI reads can carry instructions it will act on.",
      },
      {
        title: "Agents can act",
        body: "Once an AI can refund orders or read your databases, a trick message becomes a real transaction.",
      },
      {
        title: "MCP servers are new and exposed",
        body: "They hand tools to your AI, often ship without a login, and offer those tools to anyone who can reach them.",
      },
    ],
    standards: [
      "OWASP Top 10 for LLM Applications",
      "MCP security best practices",
      "MITRE ATLAS",
      "NIST AI RMF",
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

// How AI agents and analysts split the work.
export const how = {
  title: "AI agents search. People decide.",
  lead: "This is why a test with us goes further than a scan, and wider than a person working alone.",
  ai: { title: "The AI agents", points: ["Map everything you have online", "Try thousands of variations, so nothing is skipped for lack of time", "Sort the answers and pass on what looks wrong"] },
  people: { title: "Our analysts", points: ["Check every lead and drop what is not real", "Join small weak spots into one real way in", "Watch every run, and can stop it at any time"] },
  note: "The agents work only on what you signed for, inside agreed speeds and hours, and are set not to cause damage.",
} as const;

export const method = [
  {
    title: "Agree the rules",
    body: "A scoping call to settle what we test, when, and with which accounts. Nothing runs until you have authorised it in writing.",
  },
  {
    title: "Look around",
    body: "AI agents map everything in scope. Our analysts work out where a real attacker would start.",
  },
  {
    title: "Try to get in",
    body: "AI agents try thousands of variations at a time. Our analysts follow the promising ones all the way in, and prove each finding.",
  },
  {
    title: "Show you",
    body: "A report with each finding's proof, severity score (CVSS v4.0), steps to repeat it and fix, a tracker, and a call to walk your team through it.",
  },
  {
    title: "Check the fixes",
    body: "One free retest within 90 days, with its own report. Then we securely delete the test data and send you a certificate.",
  },
] as const;

export const faq = [
  {
    q: "What does AI-powered testing mean in practice?",
    a: "AI agents do the high-volume work: mapping what you have online, trying thousands of variations and sorting the responses. An analyst reviews every lead, proves it, works out how small weak spots join into a real way in and decides what goes in the report. Nothing reaches you that a person hasn't verified.",
  },
  {
    q: "Is it safe to let AI agents test our systems?",
    a: "Agents work only against the targets in your signed scope, within agreed speed limits and test times, and non-destructively by default. An analyst supervises every run and can stop it at any time.",
  },
  {
    q: "How long does an assessment take?",
    a: "It depends on scope. A focused web app or API test usually takes days, not weeks. We give you a timeline with the proposal, after a short scoping call.",
  },
  {
    q: "How will we know what is happening during the test?",
    a: "You hear from us every working day: what we're on, and what we got done. Our clients will follow that in ArxCentral, which is in private trial. Until yours is open, the same update comes by email.",
  },
  {
    q: "What do you need from us?",
    a: "A defined scope, written authorisation, test accounts for each role, and a contact during testing. A staging environment is ideal; production works with agreed windows.",
  },
  {
    q: "Will testing disrupt our systems?",
    a: "Testing is non-destructive by default. Tests that could take a system offline (denial of service) or change your data stay out of scope unless you explicitly ask for them.",
  },
  {
    q: "Do you retest after we fix things?",
    a: "Yes. We verify each fix and update the report so you have closure evidence for every finding.",
  },
  {
    q: "Are you CERT-In empanelled?",
    a: "No. If a regulator or your customer requires a CERT-In empanelled auditor, we'll tell you before you order, so you never pay for a report you can't use.",
  },
] as const;

// Shared questions added under each service's own FAQ.
export const sharedFaq = [faq[2], faq[3], faq[5], faq[6], faq[7]] as const;

// The sample reports: the section on /services, and the request form on each service page.
export const sampleReport = {
  title: "Read one before you book",
  body: "A full report on a made-up company: a summary for leadership, the story of the attack, and every finding with its proof, severity score (CVSS) and fix.",
  note: "The company, its data and the evidence are made up.",
  /** What is inside, for the drawing on /services. */
  inside: ["A summary in plain words", "Each weak spot, proven", "How to fix each one", "Closed after the retest"],
} as const;
