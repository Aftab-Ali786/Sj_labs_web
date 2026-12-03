import { Section, SectionHeading, ButtonLink } from "@/components/ui";
import { CardGrid } from "./CardGrid";
import { lab } from "@/content/en/lab";

export function AILab({ preview = false }: { preview?: boolean }) {
  const items = preview ? lab.slice(0, 3) : lab;
  return (
    <Section id="ai-lab" tone="light">
      <SectionHeading title="AI Lab" intro="Prototypes and technology experiments that show how we think. Every item here is a prototype or internal demonstration, not a client deployment." />
      <CardGrid
        items={items.map((l) => ({
          title: l.title, text: l.description,
          badge: <span className="inline-block rounded-full bg-paper-2 px-2.5 py-0.5 text-sm font-medium">Prototype / Internal Demonstration</span>,
          extra: (
            <div className="mt-4 space-y-2 text-sm">
              <p className="text-muted">{l.stack.join(" · ")}</p>
              {l.built && l.demoUrl ? <a className="font-medium text-accent underline underline-offset-4" href={l.demoUrl}>Open demo</a> : <p className="font-medium">{l.built ? "Demo available on request" : "Demo in progress"}</p>}
            </div>
          ),
        }))}
      />
      {preview && <div className="mt-10"><ButtonLink href="/ai-lab" variant="ghost">Explore the AI Lab</ButtonLink></div>}
    </Section>
  );
}
