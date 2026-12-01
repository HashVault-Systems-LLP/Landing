import type { APIRoute } from "astro";
import { contactEmail } from "../../content/site";
import {
  KIND_LABEL,
  notificationEmailHtml,
  sendEmail,
  thankYouEmailHtml,
  type ContactPayload,
} from "../../lib/email";

// The one route that runs on demand; everything else is prerendered.
export const prerender = false;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = {
  name: 200,
  email: 320,
  organisation: 300,
  phone: 40,
  topic: 120,
  message: 5000,
} as const;

// Per-IP rate limit: a few briefs per window is plenty for a person. In memory, so it
// resets on restart and isn't shared between instances; enough to blunt a burst of spam.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  // Honeypot filled in: pretend it worked so the bot moves on.
  if (typeof body["website"] === "string" && body["website"].trim())
    return json({ success: true });

  const str = (key: keyof typeof LIMITS) => {
    const v = body[key];
    return typeof v === "string" ? v.trim().slice(0, LIMITS[key]) : "";
  };
  const kind = body["kind"];
  if (
    kind !== "asm" &&
    kind !== "services" &&
    kind !== "workshops" &&
    kind !== "report"
  ) {
    return json({ error: "Unknown form." }, 400);
  }
  const data: ContactPayload = {
    kind,
    name: str("name"),
    email: str("email"),
    organisation: str("organisation"),
    phone: str("phone"),
    topic: str("topic"),
    message: str("message"),
  };

  if (!data.name || !data.email || !data.organisation) {
    return json({ error: "Name, email and organisation are required." }, 400);
  }
  if (!EMAIL.test(data.email)) {
    return json({ error: "Enter a valid email address." }, 400);
  }
  if (rateLimited(clientAddress)) {
    return json(
      { error: `Too many requests. Please email ${contactEmail} directly.` },
      429,
    );
  }

  // The team notification is what matters; if it fails, the enquiry would be lost, so report it.
  try {
    await sendEmail({
      // hashvaultsystems.com must be verified in Resend → Domains.
      // For local testing without it, use "onboarding@resend.dev".
      from: "HashVault Contact Form <no-reply@hashvaultsystems.com>",
      to: contactEmail,
      subject: `${KIND_LABEL[data.kind]}: ${data.name} — ${data.organisation}`,
      html: notificationEmailHtml(data),
    });
  } catch (err) {
    console.error("[contact] Team notification failed:", err);
    return json(
      { error: `Failed to send. Please email ${contactEmail} directly.` },
      500,
    );
  }

  // The confirmation is a courtesy: the team already has the brief, so a failure here is only logged.
  try {
    await sendEmail({
      from: "HashVault Systems <no-reply@hashvaultsystems.com>",
      to: data.email,
      subject: "We've received your inquiry — HashVault Systems",
      html: thankYouEmailHtml(data),
    });
  } catch (err) {
    console.error("[contact] Confirmation email failed:", err);
  }

  return json({ success: true });
};
