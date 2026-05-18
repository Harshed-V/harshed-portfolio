import type { IncomingMessage, ServerResponse } from "node:http";

import {
  ContactHttpError,
  type ContactPayload,
  extractContactMeta,
  sendContactEmail,
} from "../src/lib/contact-mail.js";

type RequestWithBody = IncomingMessage & {
  body?: unknown;
};

type ResponseBody = {
  message?: string;
  error?: string;
};

function json(res: ServerResponse, statusCode: number, body: ResponseBody): void {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
}

async function readJsonBody(req: RequestWithBody): Promise<ContactPayload> {
  if (req.body && typeof req.body === "object") {
    return req.body as ContactPayload;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) {
    return {};
  }

  try {
    return JSON.parse(raw) as ContactPayload;
  } catch {
    throw new ContactHttpError(400, "Invalid JSON payload.");
  }
}

export default async function handler(req: RequestWithBody, res: ServerResponse): Promise<void> {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "POST") {
    json(res, 405, { error: "Method not allowed." });
    return;
  }

  try {
    const message = await sendContactEmail(await readJsonBody(req), process.env, extractContactMeta(req.headers));
    json(res, 200, { message });
  } catch (error) {
    console.error("Contact form submission failed:", error);

    const status = error instanceof ContactHttpError ? error.status : 500;

    json(res, status, {
      error: error instanceof Error ? error.message : "Transmission failed. Please try again.",
    });
  }
}
