// The six pain points we solve, in the buyer's words (one-stop redesign, 2026-12-24).
// Each is a tab on the home page and a page at /solutions/<slug>. Same rule as everywhere:
// only claims we can back up. Anything about the platform is "being built to".
import type { OfferId } from "./offers";
import { sources } from "./platform";

type Point = { title: string; body: string };
/** A published number: `share` (0 to 1) is how much of its bar is filled. */
type Stat = { value: string; share: number; claim: string; source: { publisher: string; title: string; url: string } };

export type Solution = {
  slug: string;
  /** Short name for menus. */
  name: string;
  /** The pain, as the buyer would say it. */
  pain: string;
  /** One line under the pain on the home page. */
  summary: string;
  lead: string;
  wrong: readonly Point[];
  /** Which offers answer it, most direct first. `href`/`label` point somewhere more specific than the offer's own page. */
  help: readonly { offer: OfferId; body: string; href?: string; label?: string }[];
  get: readonly string[];
  stats?: readonly Stat[];
  /** What to ask for on the contact page. */
  need: "managed" | "pentest" | "ctem" | "workshop";
};

export const solutions: readonly Solution[] = [
  {
    slug: "no-security-team",
    name: "No security team",
    pain: "We have no security team.",
    summary: "Security is somebody's side job, and it only gets attention when something breaks.",
    lead: "In many companies security is nobody's whole job. The work still has to be done: customers ask about it, auditors ask about it, and attackers do not wait for you to hire.",
    wrong: [
      {
        title: "Security is a side job",
        body: "An engineer or the CTO picks it up between releases, so it gets attention only when something breaks or a customer asks.",
      },
      {
        title: "Tools need someone to run them",
        body: "A scanning tool produces a list. Somebody still has to work out what is real, who should fix it and whether the fix worked.",
      },
      {
        title: "Hiring is slow",
        body: "A first security hire takes months to find, and one person cannot test, sort and follow up everything alone.",
      },
    ],
    help: [
      {
        offer: "managed",
        body: "We become your security team. We keep track of what you run, test it on a schedule we agree, send each proven finding to the right person with the steps to fix it, and test again until it is closed.",
      },
      {
        offer: "pentest",
        body: "If one test is all you need for now, we agree what to cover, run it, walk your team through the results and re-test the fixes.",
      },
      {
        offer: "platform",
        body: "The platform is being built to do the same work all the time, so a small team can keep it going.",
      },
    ],
    get: [
      "One team that knows your systems",
      "Findings proven, with evidence",
      "Fix steps your engineers can follow",
      "A re-test before anything is marked closed",
      "A summary you can show customers and auditors",
    ],
    need: "managed",
  },
  {
    slug: "proof-for-customers",
    name: "Proof for customers and auditors",
    pain: "A customer or auditor wants proof.",
    summary: "A deal or an audit is waiting on an independent security test and a report that stands up.",
    lead: "A large customer sends a security questionnaire, or an audit for ISO 27001, SOC 2 or PCI DSS asks for an independent test. You need a report that stands up to a reviewer, and you need it soon.",
    wrong: [
      {
        title: "The deal waits on it",
        body: "The buyer will not sign until their security team has seen a recent test report, and the clock is theirs, not yours.",
      },
      {
        title: "A scan is not a test",
        body: "Reviewers can tell an automatic scan from a real test. They look for testing done by people, evidence and a retest.",
      },
      {
        title: "Fixed is not the same as proven fixed",
        body: "They ask what you fixed and how you know. A ticket marked done is not an answer.",
      },
    ],
    help: [
      {
        offer: "pentest",
        body: "AI agents and analysts test your system against the public standard for it. The report rates how serious each finding is (CVSS v4.0), with the evidence, the steps to repeat it and the fix. One free retest within 90 days comes with its own retest report.",
      },
      {
        offer: "managed",
        body: "Testing on a regular schedule, so the next questionnaire is answered from a current record and not in a rush.",
      },
      {
        offer: "platform",
        body: "The platform is being built to keep the evidence behind every closed fix, so proof builds up as the work is done.",
      },
    ],
    get: [
      "Seven full sample reports to read before you buy",
      "A fixed quote before work starts",
      "A report with the evidence for every finding and the steps to repeat it",
      "A walkthrough call with the analysts who did the test",
      "One free retest within 90 days, with a retest report",
      "Test data deleted securely, with a destruction certificate",
    ],
    need: "pentest",
  },
  {
    slug: "unknown-exposure",
    name: "Unknown exposure",
    pain: "We don't know what we have exposed.",
    summary: "Servers, test sites and AI tools go live faster than anyone can list them.",
    lead: "Engineers start cloud services, test copies of your site and AI tools faster than anyone can list them. The list is out of date within weeks, and you cannot protect what you do not know is there.",
    wrong: [
      {
        title: "Forgotten systems stay online",
        body: "An old test site or server keeps running long after the project ends, and nobody updates it.",
      },
      {
        title: "New things appear every week",
        body: "A new web address, a storage folder, an AI model for an experiment. None of them go through a review.",
      },
      {
        title: "Attackers look from the outside",
        body: "They do not read your list. They see what answers on the internet, including what you forgot.",
      },
    ],
    help: [
      {
        offer: "pentest",
        body: "An external network test maps what you expose to the internet today and proves which of it an attacker could use.",
        href: "/services/external-network",
        label: "See external network testing",
      },
      {
        offer: "managed",
        body: "A starting review of what you expose, then repeat checks on a schedule we agree, so new ones are caught.",
      },
      {
        offer: "platform",
        body: "The platform is being built to read your cloud, code and domain records (DNS) from the inside, then check from the internet which of it can be reached.",
      },
    ],
    get: [
      "A list of what you expose to the internet",
      "Proof of which exposures an attacker could use",
      "A fix for each one, and a re-test",
      "A free start: our subdomain finder shows the web addresses already on public record",
    ],
    need: "pentest",
  },
  {
    slug: "alerts-to-fixes",
    name: "Too many alerts, too few fixes",
    pain: "Too many alerts, too few fixes.",
    summary: "The scanner list keeps growing. Few items are real, nobody owns them, and nothing gets closed.",
    lead: "Scanners produce long lists. Few of the items are real, nobody is sure whose they are, and tickets close without anyone checking the fix worked. Finding more is not the problem. Getting things fixed is.",
    stats: [
      { value: "1 in 213", share: 1 / 213, claim: "scanner findings can really be used to break in.", source: sources.hadrian },
      { value: "51%", share: 0.51, claim: "of organisations assign an owner to new exposures.", source: sources.axonius },
    ],
    wrong: [
      {
        title: "Which are real?",
        body: "Hundreds of alerts, and no proof of which ones an attacker can actually use.",
      },
      {
        title: "Who should fix it?",
        body: "No named owner, so the ticket moves from team to team while the way in stays open.",
      },
      {
        title: "Is it really fixed?",
        body: "General advice and no second check. The ticket closes, the way in stays.",
      },
    ],
    help: [
      {
        offer: "managed",
        body: "Our analysts do this today: prove what is real, hand each finding to the person you name for that system with the steps to fix it, and re-test until it is closed.",
      },
      {
        offer: "platform",
        body: "The platform is being built to prove each exposure safely, name the team that owns it and say why, send the fix written for their system, and re-check before anything closes.",
      },
    ],
    get: [
      "A short list of what is proven, not a long list of maybes",
      "Evidence attached to every finding",
      "A fix written for the system it is in",
      "Nothing closed until a re-test passes",
    ],
    need: "managed",
  },
  {
    slug: "ai-security",
    name: "Building with AI",
    pain: "We are building with AI. Can it be tricked?",
    summary: "Your chatbot can be talked into leaking customer data. Your AI agent can send a refund because a message told it to. We attack both before anyone else does, and show you how to stop it.",
    lead: "A chatbot that answers customers. An agent that can issue refunds. An assistant that reads your documents. Each one listens to anyone who can write to it. We find out what yours can be talked into, then show you how to stop it.",
    wrong: [
      {
        title: "It says too much",
        body: "The right question makes a chatbot repeat its hidden instructions, an internal document or another customer's order.",
      },
      {
        title: "It does what it is told",
        body: "An agent that can refund, email or change records will act on a trick hidden in a review, an email or a web page.",
      },
      {
        title: "Anyone can reach it",
        body: "A model or tool connection (an MCP server) started for an experiment often has no login. Whoever finds it can use it.",
      },
    ],
    help: [
      {
        offer: "pentest",
        body: "We attack the whole AI feature, not only the model: what it was told, what it can read, which tools it can use and who can reach it. AI agents send thousands of trick messages, our analysts build the harder attacks, and each finding comes with the proof and the change to make.",
        href: "/services/ai-llm-mcp",
        label: "See AI, LLM and MCP testing",
      },
      {
        offer: "platform",
        body: "The platform is being built to find the AI services in your cloud and code, and check which of them are open to the internet.",
      },
    ],
    get: [
      "What your chatbot will give away, and to whom",
      "What your AI agent can be made to do",
      "The limits, checks and logins to add, in order",
      "One free retest within 90 days, to show the tricks no longer work",
    ],
    need: "pentest",
  },
  {
    slug: "team-skills",
    name: "Security skills for your team",
    pain: "Our engineers need security skills.",
    summary: "Most security problems start as ordinary engineering decisions.",
    lead: "Most security problems start as ordinary engineering decisions. Engineers who have attacked a system themselves build safer ones.",
    wrong: [
      {
        title: "Slides do not stick",
        body: "People remember what they do, not what they hear. A talk about a common bug is soon forgotten.",
      },
      {
        title: "Theory is far from the job",
        body: "Courses that never touch a real tool or a real attack leave engineers unable to spot the same problem in their own code.",
      },
      {
        title: "Lessons from tests get lost",
        body: "A test report lands with one person. The rest of the team never learns how the issue was found.",
      },
    ],
    help: [
      {
        offer: "training",
        body: "Workshops led by practitioners, 70% hands-on and 30% theory, in live practice labs that follow how real attackers work. Tracks run from first steps to web application and cloud security, or we build one for your team.",
      },
      {
        offer: "pentest",
        body: "Every test ends with a walkthrough call, where the analysts show your engineers how each issue was found and how to fix it.",
      },
    ],
    get: [
      "Sessions run by people who test systems for a living",
      "Live labs, not slides",
      "A debrief at every stage",
      "A written proposal within 24 hours of your brief",
    ],
    need: "workshop",
  },
];
