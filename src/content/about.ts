// About page copy: who HashVault is, why it exists and who leads the work. Moved here
// from the workshops page; the same rule applies: only claims we can back up.

export const hero = {
  title: "Practitioners building security that holds up",
  body: "We are a security company run by people who break systems for a living. We are one security partner for the whole job: managed security, penetration testing and hands-on workshops today, and an AI-first exposure management platform in development.",
} as const;

// The story, from the pitch: why the platform, and why the services are not a side business.
export const story = {
  title: "Finding more is the easy part",
  paragraphs: [
    "Scanners and attack surface tools find plenty. What stays open is the rest of the job: knowing which findings are real, who should fix them, and whether the fix held. We call these the four gaps: assets, exploitability, ownership and closure.",
    "The platform is being built to close them. It will find what you run, prove what is exploitable safely and with evidence, name the team that should fix it, write the fix for your stack, and re-check before anything is marked closed.",
    "The same people who test production systems for clients are the ones building it. That is why the pentest work and the product share one standard: show the evidence.",
  ],
} as const;

export const problem = {
  title:
    "Most security training is built to finish a course, not to get you ready for real work",
  gaps: [
    {
      title: "Theory first",
      body: "Training in colleges and corporate programmes is still largely theory-driven. Many learners finish a course without ever using real attacker tools or working in a practical lab.",
    },
    {
      title: "Behind the threats",
      body: "Fixed syllabuses struggle to keep up with badly set up cloud accounts, misuse of APIs and new attacker tricks. Lessons lag behind what teams actually face.",
    },
    {
      title: "Certificates, not capability",
      body: "Security teams need people who can sort alerts, think like attackers and explain their reasoning under pressure. The industry has plenty of certificates and not enough of that.",
    },
  ],
} as const;

export const principle =
  "Build practitioners who are practically ready, with industry-level exposure to the tools and techniques in use today.";

type Leader = {
  name: string;
  role: string;
  /** Portrait in public/team. */
  photo: string;
  /** Profile URL. The link shows once it's set. */
  linkedin?: string;
};

// A formal leadership block, About only: names, titles and profile links.
export const leadership: { title: string; people: readonly Leader[] } = {
  title: "Who leads HashVault",
  people: [
    { name: "Adithyakarthik M", role: "Founder & CEO", photo: "/team/adithyakarthik.avif" },
    { name: "Abhishek M L", role: "Co-Founder & CTO", photo: "/team/abhishek.avif" },
  ],
};

// What every client can hold us to.
export const commitments = [
  {
    title: "AI agents search, people prove",
    body: "AI agents cover far more ground than a person could. An analyst proves every issue before it reaches your report.",
  },
  {
    title: "Critical issues the same day",
    body: "When we confirm a critical finding, you hear about it that day, not in the report two weeks later.",
  },
  {
    title: "Straight answers on what we're not",
    body: "We're not CERT-In empanelled. If your regulator needs an empanelled auditor, we'll tell you before you order.",
  },
] as const;

export const contact = {
  title: "Talk to our team",
  body: "Every enquiry is read by the people who do the work and answered within one business day. Use the contact form, or just email us.",
} as const;
