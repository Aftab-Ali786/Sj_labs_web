import { Section } from "@/components/ui";

const beats = [
  { k: "The problem", t: "Businesses have more data, workflows and complexity than traditional software can efficiently handle." },
  { k: "The opportunity", t: "AI lets businesses build intelligent systems around the way their work actually happens." },
  { k: "SJ AI Labs", t: "We design, build and operate those systems." },
];

export function Narrative() {
  return (
    <Section>
      <div className="grid gap-12 md:gap-16">
        {beats.map((b) => (
          <div key={b.k} className="grid gap-3 md:grid-cols-[14rem_1fr] md:gap-10">
            <h2 className="text-lg font-semibold text-accent">{b.k}</h2>
            <p className="max-w-3xl font-display text-2xl leading-snug md:text-4xl">{b.t}</p>
          </div>
        ))}
      </div>
      <p className="mt-14 max-w-3xl border-l-2 border-accent pl-5 text-lg text-muted md:text-xl">
        We don&apos;t just add AI to existing software. We help businesses rethink how work gets done.
      </p>
    </Section>
  );
}
