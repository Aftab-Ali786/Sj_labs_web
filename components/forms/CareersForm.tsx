import { LeadForm, type FieldDef } from "./LeadForm";
import { site } from "@/lib/site";
import { roles } from "@/content/en/careers";

const fields: FieldDef[] = [
  { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "linkedin", label: "LinkedIn", type: "url", placeholder: "https://linkedin.com/in/…" },
  { name: "github", label: "GitHub", type: "url", placeholder: "https://github.com/…" },
  { name: "portfolio", label: "Portfolio", type: "url", placeholder: "https://" },
  { name: "interest", label: "Area of interest", type: "select", required: true, options: [...roles, "Something else"] },
  { name: "skills", label: "Skills", type: "textarea", required: true, hint: "Tools, languages, domains, and something you have built." },
  { name: "resume", label: "Resume", type: "file", accept: ".pdf,.doc,.docx", hint: "PDF or Word, up to 5 MB.", full: true },
  { name: "consent", label: "I agree that SJ AI Labs may store and use these details to consider me for future opportunities.", type: "checkbox", required: true },
];

export function CareersForm() {
  return (
    <LeadForm
      endpoint="/api/careers"
      fields={fields}
      submitLabel="Send my details"
      successTitle="Thanks — we have your details."
      successBody="We read every submission. This does not guarantee an interview or employment, but we will get in touch if there is a fit."
      event="careers_submit"
      turnstileSiteKey={site.turnstileSiteKey || undefined}
    />
  );
}
