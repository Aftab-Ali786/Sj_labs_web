import { Section, SectionHeading, ButtonLink } from "@/components/ui";
import { ServiceCard } from "./ServiceCard";
import { homeServices, services } from "@/content/en/services";

export function Services({ all = false, tone = "soft" }: { all?: boolean; tone?: "light" | "soft" }) {
  const list = all ? services : homeServices;
  return (
    <Section id="services" tone={tone}>
      <SectionHeading title="What we build" intro="Practical AI systems for real workflows. Capabilities still in development are labelled as such." />
      <ul className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {list.map((s) => <li key={s.slug}><ServiceCard service={s} /></li>)}
      </ul>
      {!all && <div className="mt-10"><ButtonLink href="/services" variant="ghost">See all services</ButtonLink></div>}
    </Section>
  );
}
