// Site-wide facts: company, navigation and footer. Page copy lives in home.ts, product.ts,
// services.ts, industries.ts, workshops.ts and about.ts.
import { industries } from "./industries";
import { services } from "./services";
import { solves } from "./solve";
import { useCases } from "./use-cases";

export const contactEmail = "hello@hashvaultsystems.com";
export const discordUrl = "https://discord.gg/vzkckMfD9B";

export const company = {
  name: "HashVault",
  legalName: "HashVault Systems LLP",
  location: "Bengaluru, Karnataka, India",
  url: "https://hashvaultsystems.com",
} as const;

export const productName = "HashVault CTEM";
export const productHref = "/products/ctem";

// Header button on the home page and on any page without its own.
export const defaultCta = {
  label: "Request a quote",
  href: "/#contact",
} as const;

// The main pages. `match` lists the path prefixes that belong to the page (nav highlight
// and header button); `cta` is the header button there.
export const pages = [
  {
    label: "Services",
    href: "/services",
    match: ["/services", "/industries", "/use-cases", "/solve"],
    cta: { label: "Request a quote", href: "/services#scope" },
  },
  {
    label: "Platform",
    href: productHref,
    match: ["/products"],
    cta: { label: "Get early access", href: `${productHref}#early-access` },
  },
  {
    label: "Resources",
    href: "/resources",
    match: ["/resources"],
    cta: { label: "Request a quote", href: "/services#scope" },
  },
  {
    label: "Training & workshops",
    href: "/workshops",
    match: ["/workshops"],
    cta: { label: "Book a workshop", href: "/workshops#book" },
  },
  {
    label: "About us",
    href: "/about",
    match: ["/about"],
    cta: { label: "Get in touch", href: "/about#contact" },
  },
] as const;

// The Company menu in the header.
export const companyMenu = {
  label: "Company",
  match: ["/about", "/community", "/blog"],
  links: [
    {
      label: "About us",
      href: "/about",
      body: "Who we are and who leads the work",
    },
    {
      label: "Community & blog",
      href: "/community",
      body: "Research and field notes",
    },
  ],
} as const;

// The Services menu: the problems we solve, then every service, industry and use-case page.
export const servicesMenu = {
  solves: solves.map((s) => ({
    slug: s.slug,
    label: s.short,
    href: `/solve/${s.slug}`,
  })),
  services: services.map((s) => ({
    slug: s.slug,
    label: s.name,
    href: `/services/${s.slug}`,
  })),
  industries: industries.map((i) => ({
    slug: i.slug,
    label: i.name,
    href: `/industries/${i.slug}`,
  })),
  useCases: useCases.map((u) => ({
    slug: u.slug,
    label: u.short,
    href: `/use-cases/${u.slug}`,
  })),
} as const;

/** The brand line. Defined once, so the homepage, the footer and anything else never drift. */
export const tagline = "Always watching, always testing.";

export const footer = {
  // Not the tagline: a plain description of what we do, under the logo.
  blurb:
    "Penetration testing and AI security, with every finding verified by hand. From Bengaluru.",
  columns: [
    {
      title: "What we solve",
      links: solves.map((s) => ({
        label: s.name,
        href: `/solve/${s.slug}`,
      })),
    },
    {
      title: "Services",
      links: [
        ...services.map((s) => ({
          label: s.name,
          href: `/services/${s.slug}`,
        })),
        { label: "All services", href: "/services" },
      ],
    },
    {
      title: "Industries",
      links: industries.map((i) => ({
        label: i.name,
        href: `/industries/${i.slug}`,
      })),
    },
    {
      title: "Use cases",
      links: useCases.map((u) => ({
        label: u.name,
        href: `/use-cases/${u.slug}`,
      })),
    },
    {
      title: "Platform",
      links: [
        { label: productName, href: productHref },
        { label: "How it works", href: `${productHref}#how-it-works` },
        { label: "Safety model", href: `${productHref}#safety` },
        { label: "Early access", href: `${productHref}#early-access` },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About us", href: "/about" },
        { label: "Training & workshops", href: "/workshops" },
        { label: "Community & blog", href: "/community" },
        { label: "Free subdomain finder", href: "/resources" },
        { label: "Privacy", href: "/privacy" },
      ],
    },
  ],
} as const;

export const community = {
  title: "Join a community of growing cyber enthusiasts",
  body: "Research, practitioner insights and field notes from real engagements.",
} as const;
