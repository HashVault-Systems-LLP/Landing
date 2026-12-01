// Starting prices, from the sales kit (HV-SP-01), confirmed by the team on 2026-12-01.
// INR, excluding GST. One quiet line per service, never a price table; the
// final price is fixed in a written quote after scoping.

// Starting price per service page slug. A service without one is quoted per scope.
export const startingPrice: Record<string, string> = {
  "web-application": "₹45,000",
  api: "₹40,000",
  "mobile-application": "₹85,000",
  "external-network": "₹30,000",
  "internal-network-ad": "₹1,10,000",
  cloud: "₹65,000",
};

/** The quiet one-liner for a service: "from ₹45,000 + GST", or "quoted per scope". */
export const fromPrice = (slug: string) => {
  const price = startingPrice[slug];
  return price ? `from ${price} + GST` : "quoted per scope";
};

// The "How pricing works" block on the services hub.
export const pricingNote = {
  kicker: "Pricing",
  title: "How pricing works",
  body: "Every test has a fixed price for an agreed scope, set in a written quote after a short scoping call. The price depends on the size of what we test: screens and user roles, API endpoints, live IPs or cloud accounts. If the scope grows, we quote the difference in writing before any extra work starts.",
  payment: "50% when the order is signed and 50% when the draft report is delivered. Prices are in INR and exclude GST.",
} as const;

export const included = [
  "Scoping call, rules of engagement and written authorisation",
  "Manual testing by our analysts, supported by our AI agents",
  "A report with CVSS v4.0 ratings, reproduction steps, evidence and fixes",
  "A findings tracker and a walkthrough call",
  "One free retest within 90 days, with a retest report",
  "Secure deletion of test data, with a destruction certificate",
] as const;
