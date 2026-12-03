import { z } from "zod";

// Strip control characters, normalise whitespace edges. Output is still escaped when rendered/emailed.
const clean = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
const text = (max: number) => z.string().transform(clean).pipe(z.string().max(max, `Keep this under ${max} characters.`));
const req = (min: number, max: number, what: string) =>
  z.string().transform(clean).pipe(z.string().min(min, `Enter ${what}.`).max(max, `Keep this under ${max} characters.`));
const optUrl = z
  .string()
  .transform(clean)
  .pipe(
    z
      .string()
      .max(300)
      .refine((v) => v === "" || /^https?:\/\/[^\s]+\.[^\s]+$/i.test(v), "Enter a full link starting with https://")
  );
const email = z.string().transform((s) => clean(s).toLowerCase()).pipe(z.string().email("Enter a valid email address.").max(254));
const consent = z.literal("on", { errorMap: () => ({ message: "Please tick the box so we can contact you about this request." }) });

export const SERVICE_OPTIONS = [
  "AI Agents", "AI Automation", "AI Product", "AI Transformation", "AI Engineering",
  "AI Evaluation", "AI Security", "AI Managed Services", "Other",
] as const;
export const COMPANY_SIZES = ["Just me", "2–10", "11–50", "51–200", "201–1,000", "1,000+"] as const;
export const TIMELINES = ["As soon as possible", "Within 1 month", "1–3 months", "3+ months", "Just exploring"] as const;
export const BUDGETS = ["Not sure yet", "Under USD 5,000", "USD 5,000–15,000", "USD 15,000–50,000", "USD 50,000+"] as const;

export const contactSchema = z.object({
  fullName: req(2, 100, "your full name"),
  company: text(120),
  email,
  phone: text(30).pipe(z.string().refine((v) => v === "" || /^[+()\d\s.-]{6,30}$/.test(v), "Enter a valid phone number.")),
  country: req(2, 80, "your country"),
  website: optUrl,
  companySize: z.enum(["", ...COMPANY_SIZES] as [string, ...string[]]),
  industry: text(80),
  problem: req(20, 3000, "a short description of the problem (at least 20 characters)"),
  outcome: text(2000),
  service: z.enum(SERVICE_OPTIONS as unknown as [string, ...string[]], { errorMap: () => ({ message: "Choose the closest service." }) }),
  timeline: z.enum(["", ...TIMELINES] as [string, ...string[]]),
  budget: z.enum(["", ...BUDGETS] as [string, ...string[]]),
  notes: text(2000),
  consent,
});

export const careersSchema = z.object({
  fullName: req(2, 100, "your full name"),
  email,
  linkedin: optUrl,
  github: optUrl,
  portfolio: optUrl,
  skills: req(2, 1000, "your main skills"),
  interest: req(2, 100, "an area of interest"),
  consent,
});

export const newsletterSchema = z.object({ email, consent });

export type FieldErrors = Record<string, string>;
export function toFieldErrors(err: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of err.issues) {
    const k = String(issue.path[0] ?? "form");
    if (!out[k]) out[k] = issue.message;
  }
  return out;
}

export const RESUME_MAX_BYTES = 5 * 1024 * 1024;
