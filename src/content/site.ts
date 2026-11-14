// Site-wide facts: company, navigation and footer. Page copy lives in product.ts,
// services.ts and workshops.ts.

export const contactEmail = "contact@hashvaultsystems.com";
export const discordUrl = "https://discord.gg/vzkckMfD9B";

export const company = {
  name: "HashVault",
  legalName: "HashVault Systems LLP",
  location: "Bangalore, Karnataka, India",
  url: "https://hashvaultsystems.com",
} as const;

export const productName = "HashVault ASM";

// The main pages. `cta` is the header button on that page.
export const pages = [
  {
    label: "Products",
    href: "/",
    cta: { label: "Get early access", href: "/#early-access" },
  },
  {
    label: "Services",
    href: "/services",
    cta: { label: "Request a scope", href: "/services#scope" },
  },
  {
    label: "Workshops",
    href: "/workshops",
    cta: { label: "Book a workshop", href: "/workshops#book" },
  },
  {
    label: "About",
    href: "/about",
    cta: { label: "Get in touch", href: "/about#contact" },
  },
] as const;

export const footer = {
  tagline:
    "Attack surface management, security testing and hands-on training, from Bangalore.",
  columns: [
    {
      title: "Product",
      links: [
        { label: productName, href: "/" },
        { label: "How it works", href: "/#how-it-works" },
        { label: "Safety model", href: "/#safety" },
        { label: "Early access", href: "/#early-access" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Web app VAPT", href: "/services#web" },
        { label: "API VAPT", href: "/services#api" },
        { label: "Network VAPT", href: "/services#network" },
        { label: "Cloud posture (CSPM)", href: "/services#cloud" },
        { label: "Mobile app VAPT", href: "/services#mobile" },
        { label: "AI, LLM & MCP VAPT", href: "/services#ai" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About us", href: "/about" },
        { label: "Workshops", href: "/workshops" },
        { label: "Community & blog", href: "/community" },
        { label: "Privacy", href: "/privacy" },
      ],
    },
  ],
} as const;

export const community = {
  title: "Join a community of growing cyber enthusiasts",
  body: "Research, practitioner insights and field notes from real engagements.",
} as const;
