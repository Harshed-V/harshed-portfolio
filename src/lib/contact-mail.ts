import nodemailer from "nodemailer";

export type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
};

type ContactEnv = Record<string, string | undefined>;

export type ContactMeta = {
  ip?: string;
  location?: string;
};

export class ContactHttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getEnv(env: ContactEnv, name: string): string {
  const value = env[name];
  if (!value) {
    throw new ContactHttpError(500, `Missing required environment variable: ${name}`);
  }
  return value;
}

function parseBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) return fallback;
  return ["1", "true", "yes", "on"].includes(value.trim().toLowerCase());
}

function normalizeHeaderValue(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) {
    const first = value.find((entry) => entry.trim().length > 0);
    return first?.trim();
  }

  return value?.trim() || undefined;
}

function validatePayload(payload: ContactPayload): { name: string; email: string; message: string } {
  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (!name || !email || !message) {
    throw new ContactHttpError(400, "Please complete all required fields.");
  }

  if (name.length > 120) {
    throw new ContactHttpError(400, "Name is too long.");
  }

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new ContactHttpError(400, "Please enter a valid email address.");
  }

  if (message.length > 5000) {
    throw new ContactHttpError(400, "Message is too long.");
  }

  return { name, email, message };
}

function formatTimestamp(): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}

function getClientMeta(meta: ContactMeta): { ip?: string; location?: string } {
  const ip = meta.ip?.trim();
  const location = meta.location?.trim();

  return {
    ip: ip && ip.length > 0 ? ip : undefined,
    location: location && location.length > 0 ? location : undefined,
  };
}

export function extractContactMeta(headers: Record<string, string | string[] | undefined>): ContactMeta {
  const forwardedFor = normalizeHeaderValue(headers["x-forwarded-for"]);
  const realIp = normalizeHeaderValue(headers["x-real-ip"]);
  const ip = forwardedFor?.split(",")[0]?.trim() || realIp;

  const country = normalizeHeaderValue(headers["x-vercel-ip-country"]);
  const region = normalizeHeaderValue(headers["x-vercel-ip-country-region"]);
  const city = normalizeHeaderValue(headers["x-vercel-ip-city"]);
  const location = [city, region, country].filter(Boolean).join(", ") || undefined;

  return {
    ip,
    location,
  };
}

function buildEmailText(details: {
  sourceLabel: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
  ip?: string;
  location?: string;
}): string {
  return [
    `HARSHED V PORTFOLIO SYSTEM`,
    `New Portfolio Inquiry`,
    "",
    `Sender Info`,
    `Name: ${details.name}`,
    `Email: ${details.email}`,
    `Timestamp: ${details.timestamp}`,
    ...(details.ip ? [`IP Address: ${details.ip}`] : []),
    ...(details.location ? [`Location: ${details.location}`] : []),
    "",
    `Message`,
    details.message,
    "",
    `Reply directly to this email to continue the conversation.`,
    `Sent securely from the Harshed V portfolio contact system.`,
    `Source: ${details.sourceLabel}`,
  ].join("\n");
}

function buildEmailHtml(details: {
  sourceLabel: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
  ip?: string;
  location?: string;
}): string {
  const lines: string[] = [
    `<!doctype html>`,
    `<html>`,
    `<body style="margin:0;padding:0;background-color:#0b0b0d;color:#f3efec;font-family:Arial,Helvetica,sans-serif;">`,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#0b0b0d;border-collapse:collapse;">`,
    `<tr>`,
    `<td align="center" style="padding:24px 16px;">`,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;width:100%;border-collapse:collapse;">`,
    `<tr>`,
    `<td style="padding:0 2px 12px 2px;font-size:11px;line-height:1.4;letter-spacing:0.34em;text-transform:uppercase;color:#b89b9c;font-family:Arial,Helvetica,sans-serif;">${escapeHtml(details.sourceLabel)}</td>`,
    `</tr>`,
    `<tr>`,
    `<td style="padding:0 2px 6px 2px;font-size:26px;line-height:1.15;font-weight:700;letter-spacing:-0.02em;color:#f4f0ee;">New Portfolio Inquiry</td>`,
    `</tr>`,
    `<tr>`,
    `<td style="padding:0 2px 18px 2px;font-size:14px;line-height:1.7;color:#a9a3a5;">A new message arrived through the portfolio contact system.</td>`,
    `</tr>`,
    `<tr>`,
    `<td style="padding:18px 0 0 0;">`,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;border-top:1px solid #232326;border-bottom:1px solid #232326;">`,
    `<tr>`,
    `<td style="padding:14px 0 10px 0;font-size:11px;line-height:1.4;letter-spacing:0.3em;text-transform:uppercase;color:#b89b9c;font-family:Courier New,Courier,monospace;">Sender Info</td>`,
    `</tr>`,
    `<tr>`,
    `<td style="padding:0 0 12px 0;">`,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">`,
    `<tr>`,
    `<td style="padding:0 0 10px 0;width:160px;font-size:11px;line-height:1.4;letter-spacing:0.22em;text-transform:uppercase;color:#8d8789;font-family:Courier New,Courier,monospace;">Name</td>`,
    `<td style="padding:0 0 10px 0;font-size:14px;line-height:1.6;color:#f4f0ee;">${escapeHtml(details.name)}</td>`,
    `</tr>`,
    `<tr>`,
    `<td style="padding:0 0 10px 0;width:160px;font-size:11px;line-height:1.4;letter-spacing:0.22em;text-transform:uppercase;color:#8d8789;font-family:Courier New,Courier,monospace;">Email</td>`,
    `<td style="padding:0 0 10px 0;font-size:14px;line-height:1.6;color:#f4f0ee;">${escapeHtml(details.email)}</td>`,
    `</tr>`,
    `<tr>`,
    `<td style="padding:0 0 10px 0;width:160px;font-size:11px;line-height:1.4;letter-spacing:0.22em;text-transform:uppercase;color:#8d8789;font-family:Courier New,Courier,monospace;">Timestamp</td>`,
    `<td style="padding:0 0 10px 0;font-size:14px;line-height:1.6;color:#f4f0ee;">${escapeHtml(details.timestamp)}</td>`,
    `</tr>`,
  ];

  if (details.ip) {
    lines.push(
      `<tr>`,
      `<td style="padding:0 0 10px 0;width:160px;font-size:11px;line-height:1.4;letter-spacing:0.22em;text-transform:uppercase;color:#8d8789;font-family:Courier New,Courier,monospace;">IP Address</td>`,
      `<td style="padding:0 0 10px 0;font-size:14px;line-height:1.6;color:#f4f0ee;">${escapeHtml(details.ip)}</td>`,
      `</tr>`,
    );
  }

  if (details.location) {
    lines.push(
      `<tr>`,
      `<td style="padding:0 0 0 0;width:160px;font-size:11px;line-height:1.4;letter-spacing:0.22em;text-transform:uppercase;color:#8d8789;font-family:Courier New,Courier,monospace;">Location</td>`,
      `<td style="padding:0;font-size:14px;line-height:1.6;color:#f4f0ee;">${escapeHtml(details.location)}</td>`,
      `</tr>`,
    );
  }

  lines.push(
    `</table>`,
    `</td>`,
    `</tr>`,
    `</table>`,
    `</td>`,
    `</tr>`,
    `<tr>`,
    `<td style="padding:18px 0 0 0;">`,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;border-top:1px solid #232326;border-bottom:1px solid #232326;">`,
    `<tr>`,
    `<td style="padding:14px 0 10px 0;font-size:11px;line-height:1.4;letter-spacing:0.3em;text-transform:uppercase;color:#b89b9c;font-family:Courier New,Courier,monospace;">Message</td>`,
    `</tr>`,
    `<tr>`,
    `<td style="padding:0 0 16px 0;font-size:15px;line-height:1.85;color:#f4f0ee;white-space:pre-wrap;">${escapeHtml(details.message)}</td>`,
    `</tr>`,
    `</table>`,
    `</td>`,
    `</tr>`,
    `<tr>`,
    `<td style="padding:18px 0 0 0;font-size:13px;line-height:1.7;color:#a9a3a5;">Reply directly to this email to continue the conversation.</td>`,
    `</tr>`,
    `<tr>`,
    `<td style="padding:4px 0 0 0;font-size:13px;line-height:1.7;color:#a9a3a5;">Sent securely from the Harshed V portfolio contact system.</td>`,
    `</tr>`,
    `</table>`,
    `</td>`,
    `</tr>`,
    `</table>`,
    `</body>`,
    `</html>`,
  );

  return lines.join("");
}

export async function sendContactEmail(
  payload: ContactPayload,
  env: ContactEnv,
  meta: ContactMeta = {},
): Promise<string> {
  const { name, email, message } = validatePayload(payload);
  const smtpHost = getEnv(env, "SMTP_HOST");
  const smtpPort = Number(getEnv(env, "SMTP_PORT"));
  const smtpSecure = parseBoolean(env.SMTP_SECURE, smtpPort === 465);
  const smtpUser = getEnv(env, "SMTP_USER");
  const smtpPass = getEnv(env, "SMTP_PASS");
  const fromName = env.SMTP_FROM_NAME ?? "HARSHED V";
  const fromEmail = env.SMTP_FROM_EMAIL ?? smtpUser;
  const toEmail = env.SMTP_TO_EMAIL ?? smtpUser;
  const sourceLabel = env.CONTACT_SOURCE_LABEL ?? "HARSHED V Portfolio";
  const timestamp = formatTimestamp();
  const clientMeta = getClientMeta(meta);

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const subject = `Portfolio inquiry from ${name}`;
  const text = buildEmailText({
    sourceLabel,
    name,
    email,
    message,
    timestamp,
    ...clientMeta,
  });
  const html = buildEmailHtml({
    sourceLabel,
    name,
    email,
    message,
    timestamp,
    ...clientMeta,
  });

  await transporter.sendMail({
    from: {
      name: fromName,
      address: fromEmail,
    },
    to: toEmail,
    replyTo: email,
    subject,
    text,
    html,
  });

  return "Message sent successfully.";
}
