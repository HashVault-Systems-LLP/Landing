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

// ArxCentral, working today and covered by the portal's own tests.
export const centralTrust = [
  { title: "Two steps to sign in", body: "A password and a code from a phone, for your people and for ours." },
  { title: "Every company kept apart", body: "The database itself keeps each client's data separate, not only the pages." },
  { title: "Only what each person needs", body: "Someone who only follows progress is never sent technical details. They aren't just hidden." },
  { title: "The same rule for us", body: "Our office staff can't read your problems. A consultant sees only the clients they work with." },
  { title: "Emails that give nothing away", body: "They say something is waiting. Never what we found, or where." },
  { title: "No quiet closing", body: "A problem closes only when we attack the fix and it holds. Nobody can skip that." },
] as const;

// ArxCentral, not built yet: the portal's own list of what must be true before a client's data goes in
// (HashVault-Portal, docs/plan/04-before-go-live.md). Move a line up only once it is done.
export const centralBefore = [
  { title: "Someone else tries to break in", body: "A person who didn't build it will test it, and nothing critical or high may be left open." },
  { title: "Evidence locked, one key per test", body: "Evidence and reports will be encrypted, with the main key kept outside the database." },
  { title: "Evidence gone after 90 days", body: "Its key will be destroyed, so even an old backup can't be read. Your reports and the history of your fixes stay." },
  { title: "Kept in India", body: "The server and its backups will stay in India." },
] as const;

// ArxContinuum is in development: these are design commitments, not running controls.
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
