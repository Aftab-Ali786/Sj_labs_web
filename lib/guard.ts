import { NextResponse } from "next/server";
import { hit } from "./rate-limit";
import { log } from "./logger";
import { site } from "./site";

export const json = (body: unknown, status = 200, headers?: Record<string, string>) =>
  NextResponse.json(body, { status, headers });

function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

/** CSRF (Origin check) + size cap + rate limit. Returns a Response if the request must stop. */
export function guard(req: Request, opts: { name: string; limit: number; windowMs: number; maxBytes: number }) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  let originOk = false;
  if (origin) {
    try {
      const o = new URL(origin);
      originOk = o.host === host || o.origin === new URL(site.url).origin;
    } catch {}
  }
  if (!originOk) {
    log("warn", "guard.bad_origin", { route: opts.name });
    return json({ ok: false, message: "Request blocked." }, 403);
  }
  const len = Number(req.headers.get("content-length") ?? "0");
  if (len > opts.maxBytes) return json({ ok: false, message: "That submission is too large." }, 413);

  const rl = hit(`${opts.name}:${clientIp(req)}`, opts.limit, opts.windowMs);
  if (!rl.allowed) {
    return json({ ok: false, message: "Too many attempts. Please try again later." }, 429, { "Retry-After": String(rl.retryAfterSec) });
  }
  return null;
}

/** Honeypot + minimum fill time + optional Cloudflare Turnstile. */
export async function isBot(form: FormData, req: Request): Promise<boolean> {
  if (String(form.get("hp_field") ?? "") !== "") { log("warn", "spam.honeypot"); return true; }
  // Elapsed fill time is measured on the client (avoids clock-skew false positives). A basic trap for naive bots.
  const fillMs = Number(form.get("fill_ms") ?? "0");
  if (!(fillMs >= 2500)) { log("warn", "spam.too_fast", { fillMs }); return true; }

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (secret) {
    const token = String(form.get("cf-turnstile-response") ?? "");
    if (!token) return true;
    try {
      const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token, remoteip: clientIp(req) }),
      });
      const data = (await r.json()) as { success?: boolean };
      return !data.success;
    } catch {
      return true;
    }
  }
  return false;
}

export function formToObject(form: FormData) {
  const o: Record<string, string> = {};
  for (const [k, v] of form.entries()) if (typeof v === "string") o[k] = v;
  return o;
}
