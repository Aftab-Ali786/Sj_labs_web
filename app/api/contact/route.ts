import { contactSchema, toFieldErrors } from "@/lib/validation";
import { guard, isBot, json, formToObject } from "@/lib/guard";
import { deliverLead, newLead } from "@/lib/leads/deliver";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const blocked = guard(req, { name: "contact", limit: 5, windowMs: 60 * 60 * 1000, maxBytes: 100_000 });
  if (blocked) return blocked;

  let form: FormData;
  try { form = await req.formData(); } catch { return json({ ok: false, message: "Invalid submission." }, 400); }

  if (await isBot(form, req)) return json({ ok: true }); // silent success for bots

  const parsed = contactSchema.safeParse(formToObject(form));
  if (!parsed.success) return json({ ok: false, message: "Please fix the highlighted fields.", errors: toFieldErrors(parsed.error) }, 422);

  const { consent: _c, ...data } = parsed.data;
  const result = await deliverLead(newLead("contact", { ...data, consent: "yes" }));
  if (!result.ok) return json({ ok: false, message: "We couldn't submit your request right now. Please try again shortly." }, 503);
  return json({ ok: true });
}
