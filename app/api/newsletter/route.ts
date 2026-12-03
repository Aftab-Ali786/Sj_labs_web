import { newsletterSchema, toFieldErrors } from "@/lib/validation";
import { guard, isBot, json, formToObject } from "@/lib/guard";
import { deliverLead, newLead } from "@/lib/leads/deliver";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (process.env.NEXT_PUBLIC_NEWSLETTER_ENABLED !== "true") return json({ ok: false, message: "Newsletter is not available yet." }, 404);
  const blocked = guard(req, { name: "newsletter", limit: 5, windowMs: 60 * 60 * 1000, maxBytes: 10_000 });
  if (blocked) return blocked;
  let form: FormData;
  try { form = await req.formData(); } catch { return json({ ok: false, message: "Invalid submission." }, 400); }
  if (await isBot(form, req)) return json({ ok: true });
  const parsed = newsletterSchema.safeParse(formToObject(form));
  if (!parsed.success) return json({ ok: false, message: "Please fix the highlighted fields.", errors: toFieldErrors(parsed.error) }, 422);
  const result = await deliverLead(newLead("newsletter", { email: parsed.data.email, consent: "yes" }));
  if (!result.ok) return json({ ok: false, message: "We couldn't subscribe you right now. Please try again later." }, 503);
  return json({ ok: true });
}
