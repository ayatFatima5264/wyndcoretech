import nodemailer from "nodemailer";
import { CONTACT, SERVICE_OPTIONS } from "@/lib/site";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^[+\d\s().-]{7,40}$/;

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
  Record<
    "name" | "email" | "company" | "phone" | "service" | "message" | "consent",
    string
  >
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

function stripHeaderValue(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function hasSmtpConfig() {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_PORT?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS &&
      process.env.CONTACT_EMAIL?.trim(),
  );
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const portRaw = process.env.SMTP_PORT?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_EMAIL?.trim();
  const secureRaw = process.env.SMTP_SECURE?.trim().toLowerCase();

  if (!host || !portRaw || !user || !pass || !to) {
    throw new Error("SMTP is not configured.");
  }

  const port = Number(portRaw);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error("SMTP is not configured.");
  }

  const secure = secureRaw
    ? secureRaw === "true" || secureRaw === "1"
    : port === 465;

  return { host, port, secure, user, pass, to };
}

async function sendContactEmail(payload: ContactPayload): Promise<void> {
  const config = getSmtpConfig();

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  const safeName = stripHeaderValue(payload.name);
  const safeEmail = stripHeaderValue(payload.email);
  const safeService = stripHeaderValue(payload.service);
  const safeCompany = stripHeaderValue(payload.company);
  const safePhone = stripHeaderValue(payload.phone);

  const text = [
    "New enquiry from the Wyndcore Technologies website.",
    "",
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    safeCompany ? `Company: ${safeCompany}` : null,
    safePhone ? `Phone: ${safePhone}` : null,
    `Topic: ${safeService}`,
    "",
    "Message:",
    payload.message,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  await transporter.sendMail({
    from: `"Wyndcore Website" <${config.user}>`,
    to: config.to,
    replyTo: safeEmail,
    subject: `Website enquiry: ${safeService}`,
    text,
  });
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

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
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
  if (payload.company && payload.company.length > 160) {
    errors.company = "Please shorten the company name.";
  }
  if (payload.phone && !phonePattern.test(payload.phone)) {
    errors.phone = "Please enter a valid phone number.";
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
  } else if (payload.message.length > 5000) {
    errors.message = "Please shorten your message.";
  }
  if (!payload.consent) {
    errors.consent = "Please confirm you agree to the privacy policy.";
  }

  if (Object.keys(errors).length > 0) {
    const onlyOptionalFieldErrors = Object.keys(errors).every(
      (key) => key === "company" || key === "phone",
    );
    return jsonResponse(
      {
        ok: false,
        message: onlyOptionalFieldErrors
          ? "Please check the company or phone number you entered and try again."
          : "Please check the highlighted fields and try again.",
        errors,
      },
      422,
    );
  }

  if (!hasSmtpConfig()) {
    console.error("Contact form SMTP configuration is incomplete.");
    return jsonResponse(
      {
        ok: false,
        message:
          `Message delivery is not configured yet. Please email ${CONTACT.email} directly.`,
      },
      503,
    );
  }

  try {
    await sendContactEmail(payload);
  } catch (error) {
    console.error(
      "Contact email delivery failed:",
      error && typeof error === "object" && "code" in error
        ? String(error.code)
        : error instanceof Error
          ? error.name
          : "unknown error",
    );
    return jsonResponse(
      {
        ok: false,
        message:
          `We could not deliver your message right now. Please email ${CONTACT.email} directly.`,
      },
      502,
    );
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
