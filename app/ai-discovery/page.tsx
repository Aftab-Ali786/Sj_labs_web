import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/content/en/company";
import { ContactForm } from "@/components/forms/ContactForm";
import { CheckList, PageHeader, Section, SectionHeading } from "@/components/ui";
import { CardGrid } from "@/components/sections/CardGrid";

export const metadata = buildMetadata({ title: "AI Discovery: find where AI can create value in your business", description: "Submit a business problem. We analyse the workflow, identify AI opportunities, assess feasibility and risk, and deliver an architecture, prototype recommendation and roadmap.", path: "/ai-discovery" });

const steps = ["Business discovery", "Workflow analysis", "AI opportunity identification", "Feasibility assessment", "Risk assessment", "Solution architecture", "Prototype recommendation", "Implementation roadmap"];
const gets = ["A map of where AI can and cannot help", "A feasibility view for each opportunity", "Risks and where human oversight is needed", "A proposed architecture", "A recommended first prototype", "A phased implementation roadmap"];

export default function Page() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <JsonLd data={ld} />
      <PageHeader title="AI Discovery" intro="Bring us a business problem. We work out whether AI is the right answer, what to build first and how to do it safely.">
        <a href="#start" className="btn-primary" data-track="cta_click" data-track-label="discovery_page_start">Start an AI Discovery</a>
      </PageHeader>
      <Section>
        <SectionHeading title="What happens" />
        <ol className="grid gap-3 sm:grid-cols-2">
          {steps.map((s, i) => (
            <li key={s} className="card flex items-center gap-4"><span aria-hidden className="font-display text-2xl text-accent">{i + 1}</span><span className="text-lg">{s}</span></li>
          ))}
        </ol>
      </Section>
      <Section tone="soft">
        <SectionHeading title="What you receive" intro="Scope and price are agreed in writing after an initial conversation, before any work starts." />
        <CheckList items={gets} />
      </Section>
      <Section id="start">
        <SectionHeading title="Start an AI Discovery" intro="Tell us about the problem. The more specific you are, the better our first reply." />
        <div className="max-w-3xl"><ContactForm discovery /></div>
      </Section>
      <Section tone="soft">
        <SectionHeading title="Common questions" />
        <CardGrid cols={2} items={faqs.map((f) => ({ title: f.q, text: f.a }))} />
      </Section>
    </>
  );
}
