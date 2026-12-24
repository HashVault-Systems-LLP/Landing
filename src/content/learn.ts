// Copy for /learn/ctem: a vendor-neutral explainer of Gartner's CTEM framework, then a
// short bridge to the platform (future tense: the platform is in development).

export const learnCtem = {
  title: "What is continuous threat exposure management?",
  body: "CTEM is a way of finding and fixing the ways into your company as a loop that keeps going, not a one-off list. Gartner, a research firm, describes it in five stages.",
  stagesTitle: "Five stages, run as a loop",
  stages: [
    {
      title: "Scope",
      question: "What are we responsible for?",
      body: "Decide which part of the business the programme covers this cycle, and what counts as yours: websites, networks, cloud accounts, the AI tools your teams have launched.",
    },
    {
      title: "Discover",
      question: "What is actually out there?",
      body: "Find the systems in that area and their weak spots, including the ones nobody listed: forgotten servers, tools teams set up on their own, new services.",
    },
    {
      title: "Prioritise",
      question: "Which of these matter this week?",
      body: "Rank weak spots by how likely they are to be used and what they would lead to, not by a score alone. Ones attackers already use, on systems they can reach, come first.",
    },
    {
      title: "Validate",
      question: "Is it real, and how bad?",
      body: "Confirm that an attacker could really use a weak spot, and how far it would get them, before asking anyone to drop their work to fix it.",
    },
    {
      title: "Mobilise",
      question: "Who fixes it, and is it fixed?",
      body: "Get the fix done: find who owns the system, agree the remedy, and check that it worked. Most programmes stall here, so CTEM treats it as a stage of its own.",
    },
  ],
  versusTitle: "How it differs from what you run today",
  versus: [
    {
      title: "Vulnerability management",
      body: "Scans the systems you already know about on a schedule and lists problems by how serious they look. CTEM also looks for unknown systems, tests what is real, and ends with a checked fix.",
    },
    {
      title: "Attack surface management",
      body: "Tells you what can be seen from outside. CTEM uses that as the second of its five stages.",
    },
    {
      title: "Penetration testing",
      body: "People try to break in, in depth, at one point in time. CTEM borrows that testing and runs it all the time, while a penetration test stays the right tool for depth.",
    },
  ],
  note: "CTEM is a framework, not a product. Gartner describes it; it does not certify vendors against it, and nothing here implies an endorsement of HashVault.",
  bridge: {
    title: "Where the platform fits",
    body: "The HashVault platform is being built to run this loop for you: find what you run, prove what is exploitable, name the owner and re-check until it is closed. It is in development, and we are choosing design partners now.",
    cta: { label: "See how the platform works", href: "/platform" },
  },
} as const;
