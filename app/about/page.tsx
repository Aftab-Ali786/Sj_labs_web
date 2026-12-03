import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHeader, Section, SectionHeading } from "@/components/ui";
import { CardGrid } from "@/components/sections/CardGrid";
import { values } from "@/content/en/company";
import { Roadmap } from "@/components/sections/Roadmap";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({ title: "About SJ AI Labs", description: "SJ AI Labs is an early-stage, India-born AI engineering company founded by Aftab Ali, building practical AI systems and opportunities for India's next generation of talent.", path: "/about" });

export default function Page() {
  return (
    <>
      <PageHeader title="About SJ AI Labs" intro="A serious start, an ambitious direction." />
      <Section>
        <div className="grid max-w-3xl gap-12 text-lg leading-relaxed">
          <div><h2 className="mb-3 text-3xl font-semibold">Our story</h2><p>SJ AI Labs exists because AI is changing how work gets done, and we want to build the systems that make that change useful. We are at the beginning: a small team with a clear direction, looking for our first customers, collaborators and talented people.</p></div>
          <div><h2 className="mb-3 text-3xl font-semibold">Mission</h2><p>Build practical AI systems that help businesses operate, automate and grow while creating opportunities for India&apos;s next generation of technology talent to participate in the AI economy.</p></div>
          <div><h2 className="mb-3 text-3xl font-semibold">Vision</h2><p>To grow from an AI engineering company into a technology company building AI products, platforms and infrastructure, from India, for the world.</p></div>
          <div>
            <h2 className="mb-3 text-3xl font-semibold">Founder</h2>
            <p className="font-display text-2xl">{site.founder.name}</p>
            <p className="text-muted">{site.founder.title}</p>
            {/* Add a founder biography here only with facts supplied by the founder. */}
          </div>
        </div>
      </Section>
      <Section tone="soft"><SectionHeading title="Values" /><CardGrid cols={4} items={values} /></Section>
      <Roadmap />
      <FinalCta />
    </>
  );
}
