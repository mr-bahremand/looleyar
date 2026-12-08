import { NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import { z } from "zod";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
// A second, site-wide cap keeps a single attacker from rotating spoofed IPs.
const GLOBAL_RATE_LIMIT_MAX = 30;
const MAX_BODY_BYTES = 20_000;

/**
 * In-memory rate limiting. Good enough for a single-instance deployment; if the
 * app is ever scaled horizontally this must move to a shared store (Redis).
 */
const requestLog = new Map<string, number[]>();
let globalLog: number[] = [];

function isRateLimited(ip: string, now: number): boolean {
  globalLog = globalLog.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (globalLog.length >= GLOBAL_RATE_LIMIT_MAX) return true;

  if (requestLog.size > 5_000) {
    for (const [key, timestamps] of requestLog) {
      if (timestamps.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) {
        requestLog.delete(key);
      }
    }
  }
  const recent = (requestLog.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    requestLog.set(ip, recent);
    return true;
  }
  recent.push(now);
  requestLog.set(ip, recent);
  globalLog.push(now);
  return false;
}

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

function normalizePhone(input: string): string {
  const digits = input
    .replace(/[۰-۹]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)))
    .replace(/[^\d]/g, "");
  if (digits.startsWith("0098")) return `0${digits.slice(4)}`;
  if (digits.startsWith("98") && digits.length === 12) return `0${digits.slice(2)}`;
  return digits;
}

const submissionSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(1).max(30),
  service: z.string().trim().max(120).optional(),
  message: z.string().trim().min(5).max(1500),
  // Honeypot: real users never fill this hidden field.
  website: z.string().max(200).optional(),
});

/**
 * Proxies append the address they observed to the end of `X-Forwarded-For`,
 * so the last entry is the closest we get to the real client without a trusted
 * proxy configuration. The first entry is fully client-controlled.
 */
function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const last = forwarded?.split(",").at(-1)?.trim();
  return last || request.headers.get("x-real-ip") || "unknown";
}

/**
 * Browser POSTs from another origin are rejected. Requests without an Origin
 * header (curl, server-to-server, some same-origin forms) still pass; the
 * rate limit and honeypot cover those.
 */
function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const allowed = new Set([new URL(request.url).origin, new URL(site.url).origin]);
    return allowed.has(new URL(origin).origin);
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ ok: false, error: "invalid_origin" }, { status: 403 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });
  }

  const now = Date.now();
  if (isRateLimited(clientIp(request), now)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid_input" }, { status: 400 });
  }

  // Bots that fill the honeypot get a fake success and nothing is stored.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const phone = normalizePhone(parsed.data.phone);
  if (!/^0\d{9,10}$/.test(phone)) {
    return NextResponse.json({ ok: false, error: "invalid_phone" }, { status: 400 });
  }

  try {
    const payload = await getPayload({ config });
    await payload.create({
      collection: "contact-submissions",
      data: {
        name: parsed.data.name,
        phone,
        service: parsed.data.service || "",
        message: parsed.data.message,
      },
      overrideAccess: true,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] failed to store submission:", error);
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}
