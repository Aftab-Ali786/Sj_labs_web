import { LeadForm, type FieldDef } from "./LeadForm";
import { site } from "@/lib/site";
import { BUDGETS, COMPANY_SIZES, SERVICE_OPTIONS, TIMELINES } from "@/lib/validation";
import { industries } from "@/content/en/industries";

const fields: FieldDef[] = [
  { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name" },
  { name: "company", label: "Company", type: "text", autoComplete: "organization" },
  { name: "email", label: "Business email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "country", label: "Country", type: "text", required: true, autoComplete: "country-name" },
  { name: "website", label: "Company website", type: "url", placeholder: "https://", autoComplete: "url" },
  { name: "companySize", label: "Company size", type: "select", options: COMPANY_SIZES },
  { name: "industry", label: "Industry", type: "select", options: [...industries.map((i) => i.title), "Other"] },
  { name: "problem", label: "What problem are you trying to solve?", type: "textarea", required: true, hint: "A few sentences is enough. Describe the work, who does it today and where it hurts." },
  { name: "outcome", label: "Desired outcome", type: "textarea", hint: "What would success look like?" },
  { name: "service", label: "Service interested in", type: "select", required: true, options: SERVICE_OPTIONS },
  { name: "timeline", label: "Timeline", type: "select", options: TIMELINES },
  { name: "budget", label: "Budget range", type: "select", options: BUDGETS, hint: "Helps us suggest a sensible scope. Not a commitment." },
  { name: "notes", label: "Additional information", type: "textarea", full: true },
  { name: "consent", label: "I agree that SJ AI Labs may use these details to respond to my request. I understand my data will be handled as described in the Privacy Policy.", type: "checkbox", required: true },
];

export function ContactForm({ discovery = false }: { discovery?: boolean }) {
  return (
    <LeadForm
      endpoint="/api/contact"
      fields={fields}
      submitLabel={discovery ? "Start an AI Discovery" : "Start an AI conversation"}
      successTitle="Thanks — your request has been received."
      successBody="A member of the SJ AI Labs team will read it and reply by email. If your matter is urgent, mention it in your reply and we will prioritise it."
      event="contact_submit"
      turnstileSiteKey={site.turnstileSiteKey || undefined}
    />
  );
}
