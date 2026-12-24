// Proof about the company itself. Real, checkable entries only: anything that renders
// from here hides itself while its list is empty.

// Team certifications, CVEs, bug bounty credits, talks and published research.
export const credentials: readonly string[] = [];

// Company registrations for the footer, e.g. { label: "LLPIN", value: "..." }.
export const registrations: readonly { label: string; value: string }[] = [];

// /trust: how we handle access and data. Every line repeats a commitment the site already
// makes elsewhere (home.ts `why`, ScopeForm, product.ts). Add to it only what can be shown.
export const engagementTrust = [
  {
    title: "Authorised before anything runs",
    body: "A confidentiality agreement (NDA), your written permission and agreed rules are in place before testing starts.",
  },
  {
    title: "Critical issues the same day",
    body: "When we confirm a critical issue, you hear about it that day, not in the final report.",
  },
  {
    title: "Evidence handled carefully",
    body: "Evidence captured during testing is redacted where it touches real data, in the report and everywhere else.",
  },
  {
    title: "Test data destroyed",
    body: "Data from the engagement is destroyed afterwards, and you get a certificate saying so.",
  },
] as const;

// the platform is in development: these are design commitments, not running controls.
export const productTrust = [
  {
    title: "A signed list",
    body: "Live checks will only run against the systems on a list you sign, within set hours and at the risk levels you allow.",
  },
  {
    title: "Nothing destructive, by construction",
    body: "Damaging actions, bulk data downloads and changes to your systems are blocked in the way checks are written, not by a setting.",
  },
  {
    title: "India by default",
    body: "Evidence will be stored in India by default, capped and redacted: secrets keep only a prefix, a suffix and a hash.",
  },
  {
    title: "A kill switch",
    body: "One switch for everyone, and one for each customer, will stop all active work within 30 seconds.",
  },
] as const;
