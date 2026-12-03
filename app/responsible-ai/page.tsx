import { buildMetadata } from "@/lib/seo";
import { PageHeader, Section, SectionHeading } from "@/components/ui";
import { CardGrid } from "@/components/sections/CardGrid";
import { responsible } from "@/content/en/company";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({ title: "Responsible AI", description: "AI should be powerful enough to help and controlled enough to trust. How SJ AI Labs approaches oversight, privacy, security, evaluation and monitoring.", path: "/responsible-ai" });

export default function Page() {
  return (
    <>
      <PageHeader title="Responsible AI" intro="AI should be powerful enough to help and controlled enough to trust." />
      <Section><SectionHeading title="How we build" /><CardGrid items={responsible} /></Section>
      <FinalCta />
    </>
  );
}
