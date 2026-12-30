// Site-wide facts: company, navigation and footer (one-stop redesign, 2026-12-24).
import { services } from "./services";
import { solutions } from "./solutions";

export const contactEmail = "hello@hashvaultsystems.com";
export const discordUrl = "https://discord.gg/vzkckMfD9B";

export const company = {
  name: "HashVault",
  legalName: "HashVault Systems LLP",
  location: "Bengaluru, Karnataka, India",
  url: "https://hashvaultsystems.com",
} as const;

// Two products, named by the founders on 2026-12-28.
/** Software that is being built to find and check by itself, all the time. In development. */
export const productName = "ArxContinuum";
export const productHref = "/arxcontinuum";
export const partnersHref = "/arxcontinuum/design-partners";
/** Where clients follow the work our people do. Comes with managed security and penetration testing. */
export const centralName = "ArxCentral";
export const centralHref = "/arxcentral";
/** Change this one line when clients can sign in. */
export const centralStatus = "In private trial";
/** Where every "talk to us" action lands: one form that routes by what the visitor needs. */
export const contactHref = "/contact";

/** The line. Defined once so it never drifts. */
export const line = {
  a: "One security partner",
  b: "for your whole company.",
} as const;

export const defaultCta = { label: "Talk to us", href: contactHref } as const;

export type NavItem = { label: string; href: string; note?: string };
export type NavGroup = {
  label: string;
  /** Paths that mark this group as the current one. */
  match: readonly string[];
  sections: readonly { title?: string; items: readonly NavItem[] }[];
};

// The header: five groups and one button.
export const nav: readonly NavGroup[] = [
  {
    label: "Products",
    match: [centralHref, productHref, "/learn"],
    sections: [
      {
        title: `${centralName}, for our clients`,
        items: [
          { label: "What ArxCentral does", href: centralHref, note: "Follow our testing, fix what we find" },
          { label: "ArxCentral, step by step", href: `${centralHref}#steps`, note: "From the first day to the letter" },
          { label: "ArxCentral, all year", href: `${centralHref}#year`, note: "With managed security" },
        ],
      },
      {
        title: `${productName}, in development`,
        items: [
          { label: "How ArxContinuum works", href: productHref, note: "Find, prove, own, fix, close" },
          { label: "Watch the film", href: `${productHref}#film`, note: "Forty-five seconds" },
          { label: "One exposure, start to finish", href: `${productHref}#example`, note: "A worked example" },
          { label: "Safety", href: `${productHref}#safety`, note: "Proof without damage" },
          { label: "Design partners", href: partnersHref, note: "Help shape the first version" },
          { label: "What is CTEM?", href: "/learn/ctem", note: "The idea behind it, in plain words" },
        ],
      },
    ],
  },
  {
    label: "Services",
    match: ["/services", "/managed-security", "/workshops"],
    sections: [
      {
        title: "Run by our team",
        items: [
          { label: "Managed security", href: "/managed-security", note: "Your security team, all year" },
          { label: "Workshops and training", href: "/workshops", note: "Hands-on, led by practitioners" },
        ],
      },
      {
        title: "Penetration testing",
        items: [...services.map((s) => ({ label: s.short, href: `/services/${s.slug}` })), { label: "All penetration testing", href: "/services" }],
      },
    ],
  },
  {
    label: "Solutions",
    match: ["/solutions"],
    sections: [
      {
        title: "The problem you have",
        items: solutions.map((s) => ({ label: s.name, href: `/solutions/${s.slug}`, note: s.pain })),
      },
    ],
  },
  {
    label: "Resources",
    match: ["/resources", "/community", "/blog", "/threats"],
    sections: [
      {
        items: [
          { label: "Threat feed", href: "/threats", note: "What attackers are using right now" },
          { label: "Research and blog", href: "/community", note: "Notes from real engagements" },
          { label: "Free subdomain finder", href: "/resources", note: "The names on public record for your domain" },
          { label: "Sample reports", href: "/services#reports", note: "Read the work before you buy it" },
        ],
      },
    ],
  },
  {
    label: "Company",
    match: ["/about", "/trust", "/contact"],
    sections: [
      {
        items: [
          { label: "About", href: "/about", note: "Who we are" },
          { label: "Trust and security", href: "/trust", note: "How we handle access and data" },
          { label: "Contact", href: contactHref, note: "Talk to the people who do the work" },
        ],
      },
    ],
  },
];

export const footer = {
  blurb: "HashVault is one security partner for your whole company: managed security, penetration testing and training today, and ArxContinuum in development. From Bengaluru.",
  columns: [
    {
      title: "Products",
      links: [
        { label: centralName, href: centralHref },
        { label: productName, href: productHref },
        { label: "One exposure, start to finish", href: `${productHref}#example` },
        { label: "Safety", href: `${productHref}#safety` },
        { label: "Design partners", href: partnersHref },
        { label: "What is CTEM?", href: "/learn/ctem" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Managed security", href: "/managed-security" },
        ...services.map((s) => ({ label: s.short, href: `/services/${s.slug}` })),
        { label: "All penetration testing", href: "/services" },
        { label: "Workshops and training", href: "/workshops" },
      ],
    },
    {
      title: "Solutions",
      links: solutions.map((s) => ({ label: s.name, href: `/solutions/${s.slug}` })),
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Trust and security", href: "/trust" },
        { label: "Threat feed", href: "/threats" },
        { label: "Research and blog", href: "/community" },
        { label: "Free subdomain finder", href: "/resources" },
        { label: "Contact", href: contactHref },
        { label: "Privacy", href: "/privacy" },
      ],
    },
  ],
} as const;

export const community = {
  title: "Join the community",
  body: "Research, practitioner notes and field notes from real engagements, on our Discord.",
} as const;
