// About page copy: who HashVault is, why it exists and who leads the work. Moved here
// from the workshops page; the same rule applies: only claims we can back up.

export const hero = {
  badge: "HashVault Systems LLP · Bengaluru",
  title: "Practitioners building security that holds up",
  body: "HashVault is a security company run by people who break systems for a living. We build continuous threat exposure management, test applications and infrastructure, and train the next generation of practitioners, all with the same hands-on approach.",
} as const;

// The three lines of business, each linking to its page.
export const pillars = [
  {
    label: "Product",
    title: "HashVault CTEM",
    body: "Continuous threat exposure management: every exposure proven, routed to its owner and re-tested, with evidence your auditor can use. In development, with pilots from mid-2027.",
    href: "/products/ctem",
    cta: "Get early access",
  },
  {
    label: "Services",
    title: "Security testing",
    body: "AI-powered, practitioner-verified VAPT across web apps, APIs, networks, cloud, mobile and AI systems.",
    href: "/services",
    cta: "Request a quote",
  },
  {
    label: "Workshops",
    title: "Hands-on training",
    body: "Lab-first workshops for colleges and technical teams, built around real attacker scenarios.",
    href: "/workshops",
    cta: "Book a workshop",
  },
] as const;

export const problem = {
  kicker: "Why HashVault exists",
  title:
    "Most security training still optimises for completion, not operational readiness",
  gaps: [
    {
      title: "Theory first",
      body: "Training in colleges and corporate programmes is still largely theory-driven. Many learners finish a course without ever using real attacker tools or working in a practical lab.",
    },
    {
      title: "Behind the threats",
      body: "Static curricula struggle to keep up with cloud misconfigurations, API abuse and modern attacker techniques. Content lags behind what teams actually face.",
    },
    {
      title: "Certificates, not capability",
      body: "Security teams need people who can triage alerts, think like attackers and explain their reasoning under pressure. The industry has plenty of certificates and not enough of that.",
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
export const leadership: { kicker: string; title: string; people: readonly Leader[] } = {
  kicker: "Leadership",
  title: "Who leads HashVault",
  people: [
    { name: "Adithyakarthik M", role: "Founder & CEO", photo: "/team/adithyakarthik.avif" },
    { name: "Abhishek M L", role: "Co-Founder & CTO", photo: "/team/abhishek.avif" },
  ],
};

// What every client can hold us to.
export const commitments = [
  {
    title: "Every finding verified by hand",
    body: "Our analysts reproduce every issue before it reaches your report. No unverified scanner output.",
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
  body: "Every enquiry is read by the people who do the work and answered within one business day. Pick the route that fits, or just email us.",
} as const;
