import { buildMetadata } from "@/lib/seo";
import { PageHeader, Section, SectionHeading } from "@/components/ui";
import { CardGrid } from "@/components/sections/CardGrid";

export const metadata = buildMetadata({ title: "Case studies", description: "Case studies will appear here as SJ AI Labs works with its first customers.", path: "/case-studies" });
const fields = ["Problem", "Challenge", "Approach", "Architecture", "Implementation", "Result", "Technology", "Business impact"];

export default function Page() {
  return (
    <>
      <PageHeader title="Case studies" intro="Case studies will appear here as we work with our first customers." />
      <Section>
        <SectionHeading title="What each case study will contain" intro="We will only publish real work, with client permission." />
        <CardGrid cols={4} items={fields.map((f) => ({ title: f }))} />
      </Section>
    </>
  );
}
