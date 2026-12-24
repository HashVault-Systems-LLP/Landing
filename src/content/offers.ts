// The four things HashVault offers, defined once (one-stop redesign, 2026-12-24).
// Three are sold today. The platform is in development and every page says so.

export type OfferId = "platform" | "managed" | "pentest" | "training";
export type OfferStatus = "Available today" | "In development";

export type Offer = {
  id: OfferId;
  name: string;
  status: OfferStatus;
  href: string;
  /** When to pick this one. */
  when: string;
  /** One sentence a non-specialist can follow. */
  line: string;
  cta: string;
};

export const offers: Record<OfferId, Offer> = {
  managed: {
    id: "managed",
    name: "Managed security",
    status: "Available today",
    href: "/managed-security",
    when: "You want all of it looked after, all year",
    line: "We become your security team. We keep track of what you run, plan and run the tests, chase the fixes with your people and keep the record.",
    cta: "See managed security",
  },
  pentest: {
    id: "pentest",
    name: "Penetration testing",
    status: "Available today",
    href: "/services",
    when: "You need one system tested, now",
    line: "One project with a start and an end. AI agents try thousands of ways in, our analysts prove the real ones, and you get a report and a retest.",
    cta: "See penetration testing",
  },
  training: {
    id: "training",
    name: "Workshops and training",
    status: "Available today",
    href: "/workshops",
    when: "You want your engineers to spot it first",
    line: "Hands-on sessions, led by practitioners, that teach your engineers to think like an attacker.",
    cta: "See workshops",
  },
  platform: {
    id: "platform",
    name: "The HashVault platform",
    status: "In development",
    href: "/platform",
    when: "You want it running by itself, later",
    line: "Software that is being built to find what you run, prove what is real, name who owns it and re-check every fix, all the time.",
    cta: "See the platform",
  },
};

/** The order offers appear in: what you can buy today first, then what is coming. */
export const offerOrder: readonly OfferId[] = ["managed", "pentest", "training", "platform"];
export const offerList: readonly Offer[] = offerOrder.map((id) => offers[id]);
