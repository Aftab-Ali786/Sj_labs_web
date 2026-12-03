import { Section, SectionHeading } from "@/components/ui";
import { CardGrid } from "./CardGrid";
import { engagements } from "@/content/en/company";

export function Engagements() {
  return (
    <Section id="engagement" tone="light">
      <SectionHeading title="How we work with companies" intro="Pick the shape that fits. Most relationships start with an AI Discovery." />
      <CardGrid items={engagements} />
    </Section>
  );
}
