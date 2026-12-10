import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { SERVICE_OPTIONS } from "@/lib/site";

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "contact-submissions.json");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;
const attempts = new Map<string, number[]>();

type ContactPayload = {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  message: string;
  consent: boolean;
  website: string;
};

type FieldErrors = Partial<
  Record<"name" | "email" | "service" | "message" | "consent", string>
>;

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  headers: Record<string, string> = {},
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}

function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_WINDOW_MS,
  );
  recent.push(now);
  attempts.set(ip, recent);

  if (attempts.size > 500) {
    for (const [key, values] of attempts) {
      const latest = values[values.length - 1] ?? 0;
      if (now - latest > RATE_WINDOW_MS) attempts.delete(key);
    }
  }

  return recent.length > RATE_LIMIT;
}

function asString(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

async function readSubmissions(): Promise<unknown[]> {
  try {
    const raw = await readFile(DATA_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveSubmission(submission: Record<string, unknown>) {
  await mkdir(DATA_DIR, { recursive: true });
  const existing = await readSubmissions();
  existing.push(submission);
  await writeFile(DATA_FILE, JSON.stringify(existing, null, 2), "utf8");
}

async function sendWithResend(payload: ContactPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!apiKey || !to || !from) return false;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.email,
      subject: `Website enquiry: ${payload.service}`,
      text: [
        "New enquiry from the Wyndcore Technologies website.",
        "",
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        payload.company ? `Company: ${payload.company}` : null,
        payload.phone ? `Phone: ${payload.phone}` : null,
        `Topic: ${payload.service}`,
        "",
        "Message:",
        payload.message,
      ]
        .filter((line) => line !== null)
        .join("\n"),
    }),
  });

  if (!response.ok) {
    throw new Error(`Resend responded with status ${response.status}`);
  }

  return true;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > 25_000) {
    return jsonResponse(
      { ok: false, message: "The message is too large to submit." },
      413,
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return jsonResponse(
      {
        ok: false,
        message:
          "Too many messages have been sent from this connection. Please try again later.",
      },
      429,
      { "Retry-After": String(Math.floor(RATE_WINDOW_MS / 1000)) },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse(
      { ok: false, message: "The request could not be read." },
      400,
    );
  }

  if (typeof body !== "object" || body === null) {
    return jsonResponse(
      { ok: false, message: "The request could not be read." },
      400,
    );
  }

  const source = body as Record<string, unknown>;

  const payload: ContactPayload = {
    name: asString(source.name, 120),
    email: asString(source.email, 254),
    company: asString(source.company, 160),
    phone: asString(source.phone, 40),
    service: asString(source.service, 80),
    message: asString(source.message, 5000),
    consent: source.consent === true,
    website: asString(source.website, 200),
  };

  if (payload.website) {
    return jsonResponse({ ok: true }, 200);
  }

  const errors: FieldErrors = {};

  if (payload.name.length < 2) {
    errors.name = "Please enter your full name.";
  }
  if (!emailPattern.test(payload.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (
    !payload.service ||
    !SERVICE_OPTIONS.includes(
      payload.service as (typeof SERVICE_OPTIONS)[number],
    )
  ) {
    errors.service = "Please choose a valid topic.";
  }
  if (payload.message.length < 10) {
    errors.message = "Please add a little more detail to your message.";
  }
  if (!payload.consent) {
    errors.consent = "Please confirm you agree to the privacy policy.";
  }

  if (Object.keys(errors).length > 0) {
    return jsonResponse(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        errors,
      },
      422,
    );
  }

  let delivered = false;
  try {
    delivered = await sendWithResend(payload);
  } catch (error) {
    console.error(
      "Contact email delivery failed:",
      error instanceof Error ? error.message : "unknown error",
    );
  }

  if (!delivered) {
    try {
      await saveSubmission({
        id: crypto.randomUUID(),
        receivedAt: new Date().toISOString(),
        name: payload.name,
        email: payload.email,
        company: payload.company || null,
        phone: payload.phone || null,
        service: payload.service,
        message: payload.message,
      });
    } catch (error) {
      console.error(
        "Contact submission storage failed:",
        error instanceof Error ? error.message : "unknown error",
      );
      return jsonResponse(
        {
          ok: false,
          message:
            "We could not submit your message right now. Please try again in a moment.",
        },
        500,
      );
    }
  }

  return jsonResponse(
    {
      ok: true,
      message:
        "Thank you for contacting Wyndcore Technologies. Your message has been submitted.",
    },
    200,
  );
}
