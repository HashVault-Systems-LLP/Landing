// About page copy: who HashVault is, why it exists and who leads the work. Moved here
// from the workshops page; the same rule applies: only claims we can back up.

export const hero = {
  title: "Practitioners building security that holds up",
  body: "We are a security company run by people who break systems for a living. We are one security partner for the whole job: managed security, penetration testing and hands-on workshops today, and ArxContinuum, which is in development.",
} as const;

// The story, from the pitch: why ArxContinuum, and why the services are not a side business.
export const story = {
  title: "Finding more is the easy part",
  paragraphs: [
    "Scanners and attack surface tools find plenty. What stays open is the rest of the job: knowing which findings are real, who should fix them, and whether the fix held. We call these the four gaps: assets, exploitability, ownership and closure.",
    "ArxContinuum is being built to close them. It will find what you run, prove what is exploitable safely and with evidence, name the team that should fix it, write the fix for your stack, and re-check before anything is marked closed.",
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
  bio: string;
  facts: readonly { term: string; value: string }[];
  /** Profile URL. The link shows once it's set. */
  linkedin?: string;
};

// A formal leadership block, About only. Only facts the person has confirmed go here.
export const leadership: { title: string; people: readonly Leader[] } = {
  title: "Who leads HashVault",
  people: [
    {
      name: "Adithyakarthik M",
      role: "Founder & CEO",
      photo: "/team/adithyakarthik.avif",
      bio: "Adithyakarthik comes from penetration testing, attack surface management and cloud security, and has led teams building AI security products. The focus now is building software and communities that make security practical.",
      facts: [
        { term: "Works on", value: "Attack surface, cloud and AI security" },
        { term: "Certified", value: "PNPT, from TCM Security" },
      ],
    },
    {
      name: "Abhishek M L",
      role: "Co-Founder & CTO",
      photo: "/team/abhishek.avif",
      bio: "Abhishek comes from offensive security, with penetration tests across fintech, healthcare and SaaS, and specialises in how AI apps and AI agents get attacked. Talks include cloud security at InfraSec Village, Seasides.",
      facts: [
        { term: "Works on", value: "AI, exposure management and Active Directory" },
        { term: "Certified", value: "PNPT and PSAA, from TCM Security" },
      ],
    },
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
