import { Section, SectionHeading, StatusBadge, ButtonLink } from "@/components/ui";
import { talentSteps } from "@/content/en/company";

export function TalentVision({ full = false }: { full?: boolean }) {
  return (
    <Section id="people" tone="dark">
      <div className="mb-4"><StatusBadge status="future" dark /></div>
      <SectionHeading tone="dark" title="Building India's next generation of AI talent" intro="India's young population is an enormous technological and entrepreneurial resource. We want to help more of it build, operate and own AI systems, using AI to amplify skilled people rather than replace them." />
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {talentSteps.map((s, i) => (
          <li key={s.title} className="card-dark">
            <p className="text-sm text-accent-soft" aria-hidden>{i + 1}</p>
            <h3 className="mt-1 font-display text-xl font-semibold">{s.title}</h3>
            <p className="mt-1 text-sm text-muted-dark">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-muted-dark">Learn → Build → Contribute → Earn → Lead → Create. These programmes do not exist yet. This is the company we intend to build.</p>
      {full && (
        <div className="mt-12 grid max-w-3xl gap-5 text-lg leading-relaxed text-muted-dark">
          <p>We do not see people as cheap labour. The idea is AI-augmented talent: capable young engineers and operators, supported by AI tools, doing work that is valued and fairly paid.</p>
          <p>Until formal pathways exist, the most useful thing you can do is tell us about yourself through our careers page.</p>
        </div>
      )}
      <div className="mt-10 flex flex-wrap gap-3">
        {!full && <ButtonLink href="/talent" variant="ghost">Read the vision</ButtonLink>}
        <ButtonLink href="/careers" variant={full ? "primary" : "ghost"}>Join our talent list</ButtonLink>
      </div>
    </Section>
  );
}
