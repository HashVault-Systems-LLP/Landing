// /managed-security: the security work done for a company by our team, sold today.
// It deliberately claims no response times and no monitoring.

export const hero = {
  title: "Managed security",
  line: "We become your security team, all year.",
  body: "A penetration test checks one system and ends with a report. Managed security carries on. We keep track of everything you run, decide with you what to test next, chase each fix with your people and keep the record.",
  status: "Available today",
} as const;

// The two offers people mix up, side by side: one project, or the whole job.
export const versus = {
  title: "Managed security or a penetration test?",
  lead: "A penetration test answers one question about one system. Managed security is the whole job, and it does not stop.",
  rows: [
    { label: "What it covers", pentest: "One system you pick", managed: "Everything you run, new things included" },
    { label: "How long it lasts", pentest: "Days or weeks, then it ends", managed: "All year, on a schedule we agree" },
    { label: "Who chases the fixes", pentest: "Your team does", managed: "We do, with the right person on your side" },
    { label: "What you are left with", pentest: "A report, and one free retest", managed: "A running record of what was found, fixed and checked" },
    { label: "Pick it when", pentest: "A customer, an audit or a launch needs one thing tested", managed: "Nobody on your side has the time to run security" },
  ],
  note: "Penetration tests are part of managed security. You can start with one test and move up when you need more.",
} as const;

export const included = {
  title: "What is included",
  items: [
    { title: "A starting review", body: "We map what you expose to the internet and agree what matters most." },
    { title: "Regular testing", body: "Repeat tests on a schedule we agree with you, not one report a year." },
    { title: "AI agents and analysts", body: "AI agents try thousands of ways in. An analyst proves each finding and keeps the evidence, so nothing unproven reaches you." },
    { title: "The right person, with a fix", body: "Each finding goes to the person you name for that system, with the steps to fix it and to check the fix." },
    { title: "Re-test until closed", body: "When your team says it is fixed, we test again. It closes only when the attack fails." },
    { title: "A summary you can show", body: "A regular record of what was found, fixed and re-tested, for customers and auditors." },
  ],
} as const;

export const steps = {
  title: "How it runs",
  items: [
    { title: "Agree", body: "We agree what is covered and sign the permission to test before anything is touched." },
    { title: "First test", body: "A first review and test shows where you stand today." },
    { title: "Test again", body: "We repeat it on the agreed schedule, and when something important changes." },
    { title: "Hand over", body: "Each proven finding goes to its owner with the fix." },
    { title: "Re-test", body: "We check every fix and record it as closed." },
  ],
} as const;

export const limits = {
  title: "What it is not",
  body: "Managed security is not 24/7 monitoring or incident response. We do not watch your systems around the clock or respond to a live attack. If that is what you need, we will tell you plainly.",
} as const;

export const bridge = {
  title: "The same work, in software",
  body: "The HashVault platform, in development, is being built to do this all the time.",
  cta: { label: "See the platform", href: "/platform" },
} as const;

export const closing = {
  title: "Hand us the security work",
  body: "Tell us what you run and who looks after it today. We will suggest what to cover and how often.",
} as const;
