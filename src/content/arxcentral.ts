// Copy for /arxcentral: where clients follow the work our people do. Every line describes something the
// product does today, and `centralStatus` in site.ts says who can use it. The pictures are of the real
// product, filled with two made-up companies: Zentrova (also in our sample reports) and Tamarind.

export const hero = {
  title: "ArxCentral",
  line: "The platform for managed security and pentesting",
  body: "While we test your company, you follow it here. See what we're doing today, what to fix first and how, and ask the person who found it.",
  picture: "ArxCentral's first page for a client: one test is running, 11 problems need fixing, and today's test is opened up below.",
  note: "These pictures show the real product. The companies and people in them are made up.",
} as const;

// One test from the first day to the last. The five stages are the ones the product itself shows.
export const steps = {
  title: "Where security tests go wrong, and what happens here instead",
  items: [
    {
      stage: "Testing",
      problem: "You hear nothing until the end.",
      answer: "Follow the test day by day.",
      body: "Every working morning we write what we're on. Every evening, what we got done. You see which parts are covered and which are still to come, so nobody has to ask how it's going.",
      picture: "testing",
      alt: "Day 4 of 8 of a test. Today's work, what was done on Friday, and three of six parts covered.",
    },
    {
      stage: "Report",
      problem: "A long report arrives, and nobody knows where to start.",
      answer: "Start with what matters most.",
      body: "Problems come in order, worst first. Each one says what someone could do with it, how to fix it, and how to check that it held. The full report is there to download too.",
      picture: "report",
      alt: "The first problem to fix, marked critical, with three steps to fix it and the button See how to fix it.",
    },
    {
      stage: "Fixing",
      problem: "Questions get lost in email.",
      answer: "Ask the person who did the test.",
      body: "Open a ticket on any problem and your consultant answers it there. Rather talk? Pick a free hour, and the call is booked at once.",
      picture: "ticket",
      alt: "A ticket. An engineer asks if one part of a fix can be released first, and the consultant answers the same day.",
    },
    {
      stage: "Re-check",
      problem: "“Fixed” is taken on trust.",
      answer: "We attack every fix again.",
      body: "You say it's fixed, and we try to get in again. If we still can, you see why. If we can't, the problem closes. That's the only way one closes.",
      picture: "recheck",
      alt: "The history of one problem: found, said to be fixed, attacked again and still open, fixed again, attacked again and the fix holds.",
    },
    {
      stage: "Closed",
      problem: "A customer wants proof, and the report says too much.",
      answer: "Share a letter instead.",
      body: "When every fix holds, you get a letter made for customers and auditors. It says what we tested and how it stands, never what the problems were.",
      picture: "closed",
      alt: "A closed test. All six problems are fixed, and the letter is ready to download.",
    },
  ],
} as const;

export const year = {
  title: "With managed security, it holds your whole year",
  body: "Everything you run, who looks after it, what we test and when. You agree the dates, and you can ask for others.",
  picture: "Twelve months of testing. December is open and shows today's work on the online shop.",
  more: [
    {
      title: "“Is this yours?”",
      body: "When we find something online that looks like yours, we ask. If it is, we look after it from then on.",
      picture: "yours",
      alt: "An old recipe blog was found online, with two buttons: Yes, it's ours, and No, not ours.",
    },
    {
      title: "A summary every quarter",
      body: "What we found, what's fixed and what's still open. Made to hand to a customer or an auditor.",
      picture: "papers",
      alt: "Two security summaries, April to June and July to September, each ready to download.",
    },
  ],
} as const;

export const people = {
  title: "Made for your whole team, and only your team",
  items: [
    { title: "Leads run it", body: "They invite people, agree the dates and ask for the re-check." },
    { title: "Engineers get the steps", body: "Every problem in full, how to fix it, and a direct line to us." },
    { title: "Managers see progress", body: "Counts, dates and papers. Technical details aren't just hidden from them, they are never sent." },
    { title: "Two steps to sign in", body: "A password and a code from your phone, for every person." },
    { title: "Every company kept apart", body: "The database itself keeps each client's data separate, not only the pages." },
    { title: "Emails that give nothing away", body: "They tell you something is waiting. Never what we found, or where." },
  ],
} as const;

export const which = [
  {
    title: "ArxCentral is for the work our people do",
    body: "It comes with managed security and penetration testing. You don't buy it by itself.",
    cta: { label: "See managed security", href: "/managed-security" },
  },
  {
    title: "ArxContinuum will do the work by itself",
    body: "Software that is being built to find what you run and check it all the time. It's in development.",
    cta: { label: "See ArxContinuum", href: "/arxcontinuum" },
  },
] as const;

export const closing = {
  title: "Ask us for a look inside",
  body: "Tell us what you'd like tested. We'll show you ArxCentral on the call.",
} as const;

// ArxCentral on the pages of the work it comes with (InCentral.astro).
export const comesWith = {
  /** /services */
  tests: {
    title: "Follow your test while it runs",
    body: "Penetration tests come with ArxCentral. Every working day you see what we're on, what we got done and which parts are still to come. Nobody has to ask how it's going.",
    picture: "testing",
    alt: steps.items[0].alt,
    href: "/arxcentral#steps",
  },
  /** /services/<slug> */
  test: {
    title: "Fix it with the person who found it",
    body: "Your results open in ArxCentral, worst first, each with the steps to fix it. Ask about any of them in a ticket, or book a call. When you say it's fixed, we try to get in again.",
    picture: "report",
    alt: steps.items[1].alt,
    href: "/arxcentral#steps",
  },
  /** /managed-security */
  managed: {
    title: "Your whole year, in one place",
    body: "Managed security comes with ArxCentral. It holds everything you run, who looks after it, what we test next and what is still open. Every quarter ends with a summary you can hand to a customer or an auditor.",
    picture: "year",
    alt: year.picture,
    href: "/arxcentral#year",
  },
} as const;
