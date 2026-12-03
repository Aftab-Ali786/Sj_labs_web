import { LeadForm, type FieldDef } from "./LeadForm";
import { site } from "@/lib/site";

const fields: FieldDef[] = [
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "consent", label: "Send me occasional AI insights from SJ AI Labs. I can unsubscribe at any time.", type: "checkbox", required: true },
];

// Rendered only when NEXT_PUBLIC_NEWSLETTER_ENABLED=true — enable it after wiring an email provider
// that sends a confirmation email and includes a working unsubscribe link in every message.
export function NewsletterForm() {
  if (!site.newsletterEnabled) return null;
  return (
    <LeadForm endpoint="/api/newsletter" fields={fields} submitLabel="Get AI Insights" successTitle="You're on the list." successBody="We'll only send occasional, useful emails." event="newsletter_submit" turnstileSiteKey={site.turnstileSiteKey || undefined} />
  );
}
