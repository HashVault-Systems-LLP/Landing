// Workshops page copy, carried over from the previous site. Claims stay limited to what
// HashVault actually delivers; add numbers here only once they can be backed up.

export const hero = {
  badge: "Practitioner-led cybersecurity training · Bangalore",
  title: "Security training that holds up in the real world",
  body: "Hands-on workshops for colleges and technical teams, built around real attacker scenarios, structured assessments and formats institutions can run without diluting the work into theory.",
  primaryCta: "Schedule a briefing",
  secondaryCta: "See workshop tracks",
} as const;

export type Level = "Core" | "Applied" | "Advanced" | "Tailored";

export type Workshop = {
  id: string;
  name: string;
  level: Level;
  duration: string;
  batch?: string;
  coverage: string;
};

export const workshops: readonly Workshop[] = [
  {
    id: "HV-101",
    name: "Cybersecurity Bootcamp",
    level: "Core",
    duration: "1 day",
    batch: "50–100",
    coverage:
      "Intro to security, the tools and the career paths. Ideal for anyone curious about the field.",
  },
  {
    id: "HV-210",
    name: "Ethical Hacking Bootcamp",
    level: "Applied",
    duration: "2–3 days",
    batch: "50–80",
    coverage:
      "CTF challenges, offensive workflows and real-world scenarios, solved hands-on.",
  },
  {
    id: "HV-211",
    name: "Web Application Security",
    level: "Applied",
    duration: "1–2 days",
    batch: "30–60",
    coverage:
      "OWASP Top 10, Burp Suite and practical labs, ending in a capstone that exploits a real web app.",
  },
  {
    id: "HV-212",
    name: "Cloud Security Essentials",
    level: "Advanced",
    duration: "2 days",
    batch: "30–60",
    coverage:
      "End-to-end AWS security, from finding misconfigurations to exploiting them.",
  },
  {
    id: "HV-300",
    name: "Custom packages",
    level: "Tailored",
    duration: "As scoped",
    coverage:
      "Built around your team: red teaming, secure development or cloud security, at the depth you need.",
  },
];

export const lab = {
  title: "Most of every session happens in a live lab",
  body: "Learners work through real attacker workflows with the tools practitioners use, not slides about them. A facilitator checks in at every stage.",
  points: [
    "Hands-on labs mapped to real attacker workflows",
    "Formats colleges can adopt without heavy faculty overhead",
    "Assessment checkpoints with feedback at each stage",
    "Debriefs that turn lab activity into visible capability growth",
  ],
  note: "Hosted lab environments are available as an add-on, so students can start without any local setup.",
} as const;

export const method = {
  kicker: "How delivery works",
  title: "Structured enough for institutions. Intense enough to feel real.",
  items: [
    {
      title: "70% hands-on, 30% theory",
      body: "Most of every session runs in live lab environments. People remember what they do, not what they hear, so we build accordingly.",
    },
    {
      title: "Scenario-led delivery",
      body: "Labs follow real attacker workflows: recon, enumeration, exploitation, lateral movement and covering tracks, on current tooling.",
    },
    {
      title: "A practitioner debrief at every stage",
      body: "Each session closes with a structured debrief that turns lab activity into clear capability signals and next steps for each learner.",
    },
  ],
} as const;

export const stats = [
  { value: "70/30", label: "Hands-on to theory, in every session" },
  { value: "5", label: "Workshop tracks, from first steps to cloud" },
  { value: "50–100+", label: "Students per college batch" },
  { value: "24h", label: "From your brief to a scoped proposal" },
] as const;

export const steps = [
  {
    title: "Discovery call",
    body: "We learn your department, skill baseline, dates and what you expect from the workshop.",
  },
  {
    title: "Scoped proposal",
    body: "A one to two page proposal: track, format, pricing and what we need from you.",
  },
  {
    title: "Workshop delivery",
    body: "We arrive prepared. 70% hands-on labs, 30% guided instruction, feedback collected at close.",
  },
  {
    title: "Follow-through",
    body: "A resource pack, a feedback summary and a recommended path for the next session.",
  },
] as const;

export const testimonials = [
  {
    name: "Nishita",
    role: "President, Cybersecurity Club",
    organization: "Engineering college, Bangalore",
    body: "The AWS Security workshop was highly engaging and informative, giving students a clear introduction to important cloud security concepts. It provided valuable hands-on exposure that helped bridge the gap between theory and real-world applications.",
  },
  {
    name: "Abhiram",
    role: "Vice President, Cybersecurity Club",
    organization: "Engineering college, Bangalore",
    body: "The two-day bootcamp was extremely engaging, with students actively participating throughout. It's rare to see such sustained interaction in technical events. Even long after the program, students could clearly recall the concepts that were taught.",
  },
] as const;

export const faq = [
  {
    q: "Who are these workshops designed for?",
    a: "Two audiences: college students (CS, IT and ECE batches in their second year and above) and corporate technical teams who want structured security upskilling. Both are hands-on by default; we adapt difficulty and scenario depth to the group.",
  },
  {
    q: "How many students can join a single batch?",
    a: "College batches typically run from 50 to 100+ students. For corporate engagements, cohorts of 30 to 60 keep lab quality high. For a larger intake we can run several batches in the same event window.",
  },
  {
    q: "Do students need prior cybersecurity knowledge?",
    a: "Not for the foundational tracks (HV-101 and HV-210). Basic networking and Linux help but aren't required. For Cloud Security Essentials (HV-212) some prior technical exposure is recommended. We'll match the programme to your batch after a short briefing.",
  },
  {
    q: "What does a typical workshop day look like?",
    a: "Sessions follow a 70/30 split: 70% hands-on labs and exercises, 30% framing and debrief. No death by slides. Learners spend most of their time in live environments working through attacker scenarios, with checkpoints and feedback at each stage.",
  },
  {
    q: "Do we need to set up labs, or can you work with our infrastructure?",
    a: "It depends on the programme; we'll tell you during scoping whether students need their own devices. For a more structured setup we offer our hosted lab platform as an add-on, which noticeably improves the session.",
  },
  {
    q: "How soon do we get a proposal?",
    a: "Within 24 hours of your brief. The more you share up front (batch size, department, dates and topics), the more useful the first proposal will be.",
  },
  {
    q: "Do you run multi-session engagements across a semester?",
    a: "Yes, and it's often the stronger option. Two or three workshops a semester compound learning and give students a consistent lab environment. We'll plan it around your academic calendar.",
  },
] as const;

export const pipeline = {
  title: "The real goal is a security talent pipeline you can build on",
  body: "We run single events, but the stronger move is a cadence: recurring labs each semester, sharper capability signals and a programme that draws serious talent to your institution.",
  bodyShort: "One workshop helps. A cadence each semester builds real talent.",
  perks: [
    {
      full: "A scoped proposal within 24 hours of your brief",
      short: "Proposal within 24 hours",
    },
    {
      full: "Multi-session plans that fit your academic calendar",
      short: "Semester-long plans",
    },
    {
      full: "Hosted lab environments available as an add-on",
      short: "Hosted labs available",
    },
  ],
} as const;

export const contact = {
  title:
    "Tell us the batch size, the context and what your programme is missing",
  body: "A useful brief covers student count, department, available dates and whether you want a one-day session or a multi-day bootcamp. We'll come back with a scoped proposal.",
} as const;
