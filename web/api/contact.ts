import type { IncomingMessage, ServerResponse } from "node:http";
import { Resend } from "resend";

/** The parts of Vercel's Node.js request/response helpers that we use. */
type ApiRequest = IncomingMessage & { body?: unknown };
type ApiResponse = ServerResponse & {
  status(code: number): ApiResponse;
  json(body: unknown): void;
};

const INBOX = "info@freeze.net.in";

/** Maximum length of each field. Matches the limits on the form. */
const LIMITS = {
  name: 100,
  email: 254,
  company: 150,
  phone: 30,
  product: 100,
  message: 3000,
} as const;

type Field = keyof typeof LIMITS;
type Inquiry = Record<Field, string>;

// Best-effort rate limit. The count lives in memory, so each server instance
// keeps its own and it resets on a cold start. For a strict limit, add a rate
// limit rule in the Vercel Firewall.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recentRequests = new Map<string, number[]>();

function isRateLimited(ip: string, now = Date.now()): boolean {
  for (const [key, times] of recentRequests) {
    if (times.every((t) => now - t >= WINDOW_MS)) recentRequests.delete(key);
  }

  const times = (recentRequests.get(ip) ?? []).filter(
    (t) => now - t < WINDOW_MS,
  );
  if (times.length >= MAX_PER_WINDOW) return true;

  recentRequests.set(ip, [...times, now]);
  return false;
}

function clientIp(req: ApiRequest): string {
  // Vercel sets these headers itself.
  const header = req.headers["x-real-ip"] ?? req.headers["x-forwarded-for"];
  const value = Array.isArray(header) ? header[0] : header;
  return value?.split(",")[0].trim() || "unknown";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Line breaks are only allowed in the message. */
function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ");
}

function parseInquiry(
  body: Record<string, unknown>,
): { inquiry: Inquiry } | { error: string } {
  const inquiry = {} as Inquiry;

  for (const field of Object.keys(LIMITS) as Field[]) {
    const raw = body[field] ?? "";
    if (typeof raw !== "string") return { error: `Invalid ${field}.` };

    const value = raw.trim();
    if (value.length > LIMITS[field]) {
      return { error: `Your ${field} is too long.` };
    }
    inquiry[field] = field === "message" ? value : singleLine(value);
  }

  if (!inquiry.name || !inquiry.email || !inquiry.phone) {
    return { error: "Please enter your name, email and phone number." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) {
    return { error: "Please enter a valid email address." };
  }

  return { inquiry };
}

function renderEmail(inquiry: Inquiry): string {
  const row = (label: string, value: string) =>
    `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`;

  const message = escapeHtml(inquiry.message || "No message provided.").replace(
    /\r?\n/g,
    "<br />",
  );

  return [
    "<h2>New Contact Form Submission</h2>",
    row("Name", inquiry.name),
    row("Email", inquiry.email),
    row("Phone", inquiry.phone),
    row("Company", inquiry.company || "Not provided"),
    row("Product Interest", inquiry.product || "Not specified"),
    "<hr />",
    `<p>${message}</p>`,
  ].join("\n");
}

function readBody(req: ApiRequest): Record<string, unknown> | null {
  try {
    // Vercel parses the body when it is read, and throws on invalid JSON.
    const body = req.body;
    return typeof body === "object" && body !== null && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = readBody(req);
  if (!body) {
    return res.status(400).json({ error: "Invalid request." });
  }

  // Honeypot filled in: report success so the bot doesn't try again.
  if (body.hp_check) {
    return res.status(200).json({ success: true });
  }

  const result = parseInquiry(body);
  if ("error" in result) {
    return res.status(400).json({ error: result.error });
  }

  if (isRateLimited(clientIp(req))) {
    return res.status(429).json({
      error: "Too many inquiries. Please try again in a few minutes.",
    });
  }

  const { inquiry } = result;

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);

    // Resend reports rejected emails in `error` instead of throwing.
    const { error } = await resend.emails.send({
      from: `Freeze Coolants <${INBOX}>`,
      to: INBOX,
      replyTo: inquiry.email,
      subject: `New inquiry from ${inquiry.name}`,
      html: renderEmail(inquiry),
    });

    if (error) {
      console.error("Resend rejected the inquiry email:", error);
      return res.status(502).json({ error: "Failed to send email" });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to send email" });
  }
}
