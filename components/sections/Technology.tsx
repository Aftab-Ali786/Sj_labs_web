import { Section, SectionHeading } from "@/components/ui";
import { tech } from "@/content/en/company";

export function Technology() {
  return (
    <Section id="technology" tone="light">
      <SectionHeading title="The stack we build with" intro="We choose tools for the problem. We have no exclusive partnerships with any technology provider, so our recommendations stay independent." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tech.map((g) => (
          <div key={g.group} className="card">
            <h3 className="text-xl font-semibold">{g.group}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((i) => <li key={i} className="rounded-md bg-paper-2 px-2.5 py-1 text-base">{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
