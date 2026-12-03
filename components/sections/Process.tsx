import { Section, SectionHeading } from "@/components/ui";
import { process } from "@/content/en/company";

export function Process({ tone = "dark" }: { tone?: "light" | "dark" }) {
  return (
    <Section id="how-we-work" tone={tone}>
      <SectionHeading tone={tone} title="How we work" intro="Seven stages from first conversation to a system that keeps improving." />
      <ol className="relative max-w-3xl">
        {process.map((s, i) => (
          <li key={s.title} className="relative flex gap-5 pb-9 last:pb-0">
            {i < process.length - 1 && <span aria-hidden className={`absolute left-[15px] top-9 h-[calc(100%-2rem)] w-px ${tone === "dark" ? "bg-line-dark" : "bg-line"}`} />}
            <span aria-hidden className={`z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${tone === "dark" ? "border-accent-soft/60 text-accent-soft" : "border-accent/60 text-accent"}`}>{i + 1}</span>
            <div>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className={tone === "dark" ? "text-muted-dark" : "text-muted"}>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
