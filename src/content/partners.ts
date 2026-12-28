// Copy for /arxcontinuum/design-partners. ArxContinuum is in development; pilots from mid-2027.

export const partners = {
  badge: "Pilots from mid-2027",
  title: "Help shape ArxContinuum before it ships",
  body: "ArxContinuum is in development. We want a few design partners to shape the first version: companies with real security weak spots to close and opinions about how they should be handled.",
  whoTitle: "Who we want to work with",
  who: [
    { name: "Software and SaaS", body: "Lots of code, lots of teams, and test copies of your product that stay online long after anyone needs them." },
    { name: "Hosting and cloud", body: "Systems your customers depend on, where one forgotten server becomes everyone's problem." },
    { name: "Payments and fintech", body: "Regulated data, auditors who ask for proof, and APIs (how your software talks to others) that must not leak." },
  ],
  getTitle: "What partners get",
  perks: [
    "Pilot access from mid-2027",
    "A direct line to the team building it",
    "A say in which checks and fixes we build first",
    "Preferential terms as a design partner",
  ],
  stepsTitle: "How it works",
  steps: [
    { title: "Tell us about you", body: "A few lines on your company, your stack and what you would want ArxContinuum to find first." },
    { title: "A conversation", body: "We talk through what you have open to attack and whether a pilot would be useful to you." },
    { title: "Pilot from mid-2027", body: "As slots open, partners start on the first release, with a direct line to the people building it." },
  ],
  formTitle: "Show interest",
  formLead: "A few lines is enough. We reply personally.",
  roles: [
    "Software or SaaS company",
    "Hosting or cloud provider",
    "Payments or fintech company",
    "Security or IT team lead",
    "Other",
  ],
} as const;
