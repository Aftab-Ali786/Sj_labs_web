import { buildMetadata } from "@/lib/seo";
import { ButtonLink, PageHeader, Section, SectionHeading } from "@/components/ui";
import { CardGrid } from "@/components/sections/CardGrid";

export const metadata = buildMetadata({ title: "Build with us: startups, founders, enterprises and technology companies", description: "Co-build, engineering partnerships, product development and AI transformation with SJ AI Labs.", path: "/partners" });

export default function Page() {
  return (
    <>
      <PageHeader title="Build with us" intro="We are open to working with people who are building something and want an AI engineering partner."><ButtonLink href="/contact">Talk to Our Team</ButtonLink></PageHeader>
      <Section>
        <SectionHeading title="Who this is for" />
        <CardGrid cols={4} items={[{ title: "Startups" }, { title: "Founders" }, { title: "Enterprises" }, { title: "Technology companies" }]} />
        <h2 className="mb-6 mt-16 text-3xl font-semibold">Ways to collaborate</h2>
        <CardGrid items={[{ title: "Co-building" }, { title: "AI engineering" }, { title: "Product development" }, { title: "Technology partnerships" }, { title: "AI transformation" }]} />
      </Section>
    </>
  );
}
