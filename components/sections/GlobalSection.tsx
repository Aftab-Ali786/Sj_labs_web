import { Section, SectionHeading, ButtonLink } from "@/components/ui";
import { markets } from "@/content/en/company";

export function GlobalSection({ tone = "light", full = false }: { tone?: "light" | "soft"; full?: boolean }) {
  return (
    <Section id="global" tone={tone}>
      <SectionHeading title="Built in India. Ready for the world." intro="SJ AI Labs is being built in India with a global customer mindset. We work remotely with international businesses." />
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-3" aria-label="Where we are building toward">
        {markets.map((m, i) => (
          <li key={m} className="flex items-center gap-2">
            <span className={`rounded-full border px-4 py-2 font-display text-lg ${i === 0 ? "border-accent bg-accent text-white" : "border-line bg-white"}`}>{m}</span>
            {i < markets.length - 1 && <span aria-hidden className="text-muted">→</span>}
          </li>
        ))}
      </ol>
      <p className="mt-6 max-w-2xl text-muted">India is our home base. The other markets are where we aim to work. We do not currently have offices or customers outside India.</p>
      {full && (
        <div className="mt-10 grid max-w-3xl gap-4 text-lg leading-relaxed">
          <p>Working remotely across time zones means clear written communication, documented decisions and predictable check-ins. We plan overlap hours with you at the start of every engagement.</p>
          <p>Engineering quality and honest communication travel well. We aim to earn each new market one project at a time.</p>
        </div>
      )}
      <div className="mt-10"><ButtonLink href="/contact" label="global_talk">Talk to Our Team</ButtonLink></div>
    </Section>
  );
}
