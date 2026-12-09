// Copy for /resources: the free subdomain finder. Results come from crt.name's passive
// index of Certificate Transparency logs, so the copy never promises "every" subdomain.

export const finder = {
  badge: "Free tool · Subdomain finder",
  title: "See the subdomains anyone can find for your domain",
  body: "Whenever a public TLS certificate is issued, its names go into Certificate Transparency logs that anyone can search. Attackers often start there. Enter your domain to see the subdomains already on record.",
} as const;

export const whyItMatters = {
  kicker: "Why it matters",
  title: "What a list like this tells an attacker",
  points: [
    {
      title: "Forgotten hosts",
      body: "Staging, test and old marketing sites keep their names long after anyone looks after them, and they rarely get patched.",
    },
    {
      title: "Dangling DNS",
      body: "A name that still points at a cloud service you've cancelled can be claimed by someone else, who then serves content under your domain.",
    },
    {
      title: "Login pages and admin panels",
      body: "Names like vpn, sso, admin or jenkins show where to try passwords and known exploits.",
    },
  ],
} as const;

export const nextStep = {
  title: "Found names you didn't expect?",
  body: "We can test what's actually exposed on them and show you which ones matter.",
  cta: { label: "Scope an external test", href: "/services/external-network" },
  secondary: { label: "HashVault CTEM, in development", href: "/products/ctem" },
} as const;
