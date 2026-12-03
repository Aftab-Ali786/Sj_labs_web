import { buildMetadata } from "@/lib/seo";
import { CareersForm } from "@/components/forms/CareersForm";
import { PageHeader, Section, SectionHeading } from "@/components/ui";
import { roles } from "@/content/en/careers";

export const metadata = buildMetadata({ title: "Careers: build the future with us", description: "SJ AI Labs has no open roles right now, but we welcome introductions from AI engineers, ML engineers, full-stack engineers, designers and operators.", path: "/careers" });

export default function Page() {
  return (
    <>
      <PageHeader title="Build the future with us" intro="We have no current openings. We do want to hear from people who build." />
      <Section>
        <SectionHeading title="Roles we expect to need" intro="Roles we expect to need as we grow. This is not a list of open positions." />
        <ul className="flex flex-wrap gap-2">{roles.map((r) => <li key={r} className="rounded-md border border-line bg-white px-3 py-1.5 text-lg">{r}</li>)}</ul>
      </Section>
      <Section tone="soft">
        <SectionHeading title="No current openings? Introduce yourself." intro="Submitting your details does not guarantee an interview or employment." />
        <div className="max-w-3xl"><CareersForm /></div>
      </Section>
    </>
  );
}
