import { careersSchema, toFieldErrors, RESUME_MAX_BYTES } from "@/lib/validation";
import { guard, isBot, json, formToObject } from "@/lib/guard";
import { deliverLead, newLead } from "@/lib/leads/deliver";

export const runtime = "nodejs";

const PDF = [0x25, 0x50, 0x44, 0x46]; // %PDF
const ZIP = [0x50, 0x4b, 0x03, 0x04]; // .docx
const OLE = [0xd0, 0xcf, 0x11, 0xe0]; // .doc
const startsWith = (b: Uint8Array, sig: number[]) => sig.every((x, i) => b[i] === x);

export async function POST(req: Request) {
  const blocked = guard(req, { name: "careers", limit: 3, windowMs: 60 * 60 * 1000, maxBytes: RESUME_MAX_BYTES + 100_000 });
  if (blocked) return blocked;

  let form: FormData;
  try { form = await req.formData(); } catch { return json({ ok: false, message: "Invalid submission." }, 400); }
  if (await isBot(form, req)) return json({ ok: true });

  const parsed = careersSchema.safeParse(formToObject(form));
  const errors: Record<string, string> = parsed.success ? {} : toFieldErrors(parsed.error);

  let attachment: { filename: string; contentType: string; base64: string } | undefined;
  const file = form.get("resume");
  if (file instanceof File && file.size > 0) {
    if (file.size > RESUME_MAX_BYTES) errors.resume = "Resume must be 5 MB or smaller.";
    else {
      const buf = new Uint8Array(await file.arrayBuffer());
      const ext = file.name.toLowerCase().split(".").pop();
      const ok = (ext === "pdf" && startsWith(buf, PDF)) || (ext === "docx" && startsWith(buf, ZIP)) || (ext === "doc" && startsWith(buf, OLE));
      if (!ok) errors.resume = "Upload a PDF or Word file (.pdf, .doc, .docx).";
      else attachment = { filename: `resume-${Date.now()}.${ext}`, contentType: file.type || "application/octet-stream", base64: Buffer.from(buf).toString("base64") };
    }
  }
  if (!parsed.success || Object.keys(errors).length) return json({ ok: false, message: "Please fix the highlighted fields.", errors }, 422);

  const { consent: _c, ...data } = parsed.data;
  const result = await deliverLead(newLead("career", { ...data, consent: "yes" }, attachment));
  if (!result.ok) return json({ ok: false, message: "We couldn't submit your details right now. Please try again shortly." }, 503);
  return json({ ok: true });
}
