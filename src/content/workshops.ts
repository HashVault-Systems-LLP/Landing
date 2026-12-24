// Workshops page copy, carried over from the previous site. Claims stay limited to what
// HashVault actually delivers; add numbers here only once they can be backed up.

export const hero = {
  title: "Security training that holds up in the real world",
  body: "Hands-on workshops for colleges and technical teams, built around real attacks and led by people who test systems for a living. Based in Bengaluru.",
  cta: { label: "Book a workshop", href: "/contact?need=workshop" },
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
      "Capture-the-flag (CTF) challenges and real-world attacks, solved hands-on.",
  },
  {
    id: "HV-211",
    name: "Web Application Security",
    level: "Applied",
    duration: "1–2 days",
    batch: "30–60",
    coverage:
      "The most common web flaws (the OWASP Top 10), the Burp Suite tool and practical labs, ending in a capstone where you break into a real web app.",
  },
  {
    id: "HV-212",
    name: "Cloud Security Essentials",
    level: "Advanced",
    duration: "2 days",
    batch: "30–60",
    coverage:
      "AWS cloud security from end to end: find the settings that were left open, then use them the way an attacker would.",
  },
  {
    id: "HV-300",
    name: "Custom packages",
    level: "Tailored",
    duration: "As scoped",
    coverage:
      "Built around your team: red teaming (a full mock attack), secure development or cloud security, at the depth you need.",
  },
];

/** Inside a session. The 70/30 split is drawn as a bar above these. */
export const method = {
  title: "Inside a session",
  lead: "People remember what they do, not what they hear. So learners work through real attacks in a live lab, with the tools practitioners use.",
  items: [
    {
      title: "Labs follow a real attack",
      body: "Look around, find a way in, move further, cover the tracks. All of it on current tools.",
      link: { label: "The problem this solves", href: "/solutions/team-skills" },
    },
    {
      title: "A practitioner debrief at every stage",
      body: "A facilitator checks in as you go. Each session closes by showing every learner what they can now do and what to work on next.",
    },
    {
      title: "Hosted labs, if you need them",
      body: "Available as an add-on, so students can start without any local setup.",
    },
  ],
} as const;

export const steps = [
  {
    title: "First call",
    body: "We learn your department, what people already know, your dates and what you expect.",
  },
  {
    title: "Written proposal",
    body: "Within 24 hours: one or two pages with the track, the format, a fixed quote and what we need from you.",
  },
  {
    title: "Workshop delivery",
    body: "We arrive prepared: 70% hands-on labs, 30% guided teaching, and feedback collected at the end.",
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

export const booking = {
  title: "Book a workshop",
  body: "We run single events. The stronger move is a regular programme: labs every semester, planned around your academic calendar, skills you can see growing, and a name that draws serious talent to your institution.",
} as const;
