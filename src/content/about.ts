// About page copy: who HashVault is, why it exists and who leads the work. Moved here
// from the workshops page; the same rule applies: only claims we can back up.

export const hero = {
  badge: "HashVault Systems LLP · Bangalore",
  title: "Practitioners building security that holds up",
  body: "HashVault is a security company run by people who break systems for a living. We build attack surface management, test applications and infrastructure, and train the next generation of practitioners, all with the same hands-on approach.",
} as const;

// The three lines of business, each linking to its page.
export const pillars = [
  {
    label: "Product",
    title: "HashVault ASM",
    body: "Continuous, validated external exposure management with evidence your auditor accepts. In early access.",
    href: "/",
    cta: "Get early access",
  },
  {
    label: "Services",
    title: "Security testing",
    body: "AI-powered, practitioner-verified VAPT across web apps, APIs, networks, cloud, mobile and AI systems.",
    href: "/services",
    cta: "Request a scope",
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

export const team = {
  kicker: "Who leads the work",
  title: "Built by practitioners, not by people designing around the rubric",
  founders: [
    {
      name: "Adithyakarthik M",
      role: "Founder & CEO",
      bio: "Security enthusiast focused on building software and communities: platforms, challenges and systems that make a real impact.",
      photo: "/team/adithyakarthik.avif",
    },
    {
      name: "Abhishek M L",
      role: "Co-Founder & CTO",
      bio: "Breaking systems to understand them, securing them to improve them. Focused on offensive security.",
      photo: "/team/abhishek.avif",
    },
  ],
} as const;

export const contact = {
  title: "Talk to the people who do the work",
  body: "Every enquiry reaches a founder directly. Pick the route that fits, or just email us.",
} as const;
