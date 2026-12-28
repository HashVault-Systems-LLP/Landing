// Copy for /resources: the free subdomain finder. Results come from crt.name's passive
// index of Certificate Transparency logs, so the copy never promises "every" subdomain.

export const finder = {
  title: "Subdomains on public certificates",
  soft: "for your domain",
  body: "Subdomains are the names in front of your domain, like shop.yourcompany.com. When one gets a security certificate (the browser padlock), its name goes into a public list anyone can search. Attackers often start there.",
  caveat:
    "This lists names seen on public certificates, not every subdomain you run. Hosts without a public certificate, or issued before the index picked them up, will not appear.",
} as const;

export const whyItMatters = {
  title: "What a list like this tells an attacker",
  points: [
    {
      title: "Forgotten hosts",
      body: "Staging, test and old marketing sites keep their names long after anyone looks after them, and they rarely get patched.",
    },
    {
      title: "Names left pointing nowhere",
      body: "A name that still points at a cloud service you've cancelled can be claimed by someone else, who then serves content under your domain.",
    },
    {
      title: "Login pages and admin panels",
      body: "Names like vpn, admin or login show where to try passwords and known tricks.",
    },
  ],
} as const;

export const nextStep = {
  title: "Found names you didn't expect?",
  body: "Our analysts can test what is actually exposed on them and show you which ones matter.",
  cta: { label: "Scope an external test", href: "/services/external-network" },
  secondary: { label: "How ArxContinuum will help", href: "/arxcontinuum" },
} as const;
