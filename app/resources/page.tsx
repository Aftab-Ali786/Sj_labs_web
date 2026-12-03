import { buildMetadata } from "@/lib/seo";
import { PageHeader, Section, SectionHeading, StatusBadge } from "@/components/ui";
import { CardGrid } from "@/components/sections/CardGrid";
import { resources } from "@/content/en/resources";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { site } from "@/lib/site";

export const metadata = buildMetadata({ title: "Resources: AI guides, checklists and assessments", description: "Planned AI guides, an AI readiness checklist, architecture explainers and an AI automation readiness assessment from SJ AI Labs.", path: "/resources" });

export default function Page() {
  return (
    <>
      <PageHeader title="Resources" intro="Guides and tools we are preparing. Nothing here is published until it is genuinely useful." />
      <Section>
        <SectionHeading title="Coming soon" />
        <CardGrid items={resources.map((r) => ({ title: r.title, text: r.text, badge: <StatusBadge status="developing" text="Coming soon" /> }))} />
      </Section>
      {site.newsletterEnabled && (
        <Section tone="soft"><SectionHeading title="Get AI Insights" intro="Occasional, useful emails. Unsubscribe any time." /><div className="max-w-xl"><NewsletterForm /></div></Section>
      )}
    </>
  );
}
