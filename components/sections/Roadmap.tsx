import { Section, SectionHeading, StatusBadge } from "@/components/ui";
import { roadmap, stages } from "@/content/en/company";

export function Roadmap({ withStages = false }: { withStages?: boolean }) {
  return (
    <Section id="vision" tone="soft">
      <SectionHeading title="From AI services to AI products and infrastructure" intro="Where we are, what we are building toward and what we want to become. No dates: we would rather be accurate than impressive." />
      <div className="grid gap-4 md:grid-cols-3">
        {roadmap.map((col, idx) => (
          <div key={col.label} className={`card ${idx === 0 ? "border-accent" : ""}`}>
            <h3 className="font-display text-2xl font-semibold">{col.label}</h3>
            <ul className="mt-4 space-y-2">
              {col.items.map((i) => <li key={i} className="border-t border-line pt-2">{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
      {withStages && (
        <>
          <h3 className="mb-6 mt-16 font-display text-2xl font-semibold">Six stages of the company</h3>
          <ol className="grid gap-3 md:grid-cols-2">
            {stages.map((s, i) => (
              <li key={s.title} className="card flex gap-4">
                <span aria-hidden className="font-display text-2xl text-accent">{i + 1}</span>
                <div>
                  <div className="flex flex-wrap items-center gap-2"><h4 className="text-lg font-semibold">{s.title}</h4><StatusBadge status={s.status} /></div>
                  <p className="mt-1 text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </>
      )}
    </Section>
  );
}
