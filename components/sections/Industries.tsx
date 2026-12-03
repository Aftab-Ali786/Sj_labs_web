import { Section, SectionHeading, ButtonLink } from "@/components/ui";
import { CardGrid } from "./CardGrid";
import { industries } from "@/content/en/industries";

export function Industries() {
  return (
    <Section id="industries" tone="light">
      <SectionHeading title="AI opportunities we can explore" intro="These are areas where we think AI can help and where we are keen to learn. They are opportunities to explore together, not claims of sector expertise." />
      <CardGrid cols={4} items={industries.map((i) => ({ title: i.title, href: `/industries/${i.slug}` }))} />
      <div className="mt-10"><ButtonLink href="/contact" variant="ghost">Tell us about your industry</ButtonLink></div>
    </Section>
  );
}
