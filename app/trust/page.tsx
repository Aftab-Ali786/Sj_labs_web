import { buildMetadata } from "@/lib/seo";
import { PageHeader, Section, SectionHeading } from "@/components/ui";
import { CardGrid } from "@/components/sections/CardGrid";
import { trust } from "@/content/en/company";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({ title: "How we earn trust", description: "SJ AI Labs is early-stage. Here is how we earn trust: transparent process, clear scope, documentation, security-first engineering and human oversight.", path: "/trust" });

export default function Page() {
  return (
    <>
      <PageHeader title="How we earn trust" intro="We are early-stage, and we would rather show you how we work than show you logos." />
      <Section><SectionHeading title="What you can expect" /><CardGrid items={trust} /></Section>
      <FinalCta />
    </>
  );
}
