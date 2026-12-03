import { buildMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHeader, Section } from "@/components/ui";
import { site } from "@/lib/site";
import Link from "next/link";

export const metadata = buildMetadata({ title: "Contact: start an AI conversation", description: "Tell SJ AI Labs about your problem, desired outcome and timeline. We reply by email.", path: "/contact" });

export default function Page() {
  return (
    <>
      <PageHeader title="Start an AI conversation" intro="Tell us about the problem you want to solve. A person will read it and reply by email." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_18rem]">
          <ContactForm />
          <aside className="space-y-6 text-muted">
            <div><h2 className="font-semibold text-ink">Prefer to talk?</h2><p className="mt-1"><Link className="text-accent underline underline-offset-4" href="/book">Book an AI Discovery call</Link></p></div>
            {site.contactEmail && <div><h2 className="font-semibold text-ink">Email</h2><a className="text-accent underline underline-offset-4" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></div>}
            <div><h2 className="font-semibold text-ink">Your data</h2><p className="mt-1">We use what you send only to respond to your request. See the <Link className="underline underline-offset-4" href="/legal/privacy-policy">Privacy Policy</Link> (draft).</p></div>
          </aside>
        </div>
      </Section>
    </>
  );
}
