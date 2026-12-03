import { buildMetadata } from "@/lib/seo";
import { Notice, PageHeader, Section, SectionHeading } from "@/components/ui";
import { CardGrid } from "@/components/sections/CardGrid";
import { securityPractices } from "@/content/en/company";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({ title: "Security", description: "How SJ AI Labs approaches secure development, authentication, authorization, encryption, secrets management, API security and vulnerability management.", path: "/security" });

export default function Page() {
  return (
    <>
      <PageHeader title="Security" intro="Security is part of how we design, not a step at the end." />
      <Section>
        <div className="mb-10 max-w-3xl"><Notice>These are practices we follow. SJ AI Labs does not currently hold security or compliance certifications such as ISO 27001 or SOC 2. If your project requires them, tell us early.</Notice></div>
        <SectionHeading title="Our practices" />
        <CardGrid items={securityPractices} />
      </Section>
      <FinalCta />
    </>
  );
}
