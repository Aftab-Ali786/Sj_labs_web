import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getIndustry, industries } from "@/content/en/industries";
import { buildMetadata } from "@/lib/seo";
import { ButtonLink, CheckList, Notice, PageHeader, Section, SectionHeading } from "@/components/ui";
import { FinalCta } from "@/components/sections/FinalCta";

export const dynamicParams = false;
export const generateStaticParams = () => industries.map((i) => ({ slug: i.slug }));

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const i = getIndustry(params.slug);
  if (!i) return {};
  return buildMetadata({ title: `AI opportunities in ${i.title}`, description: `AI opportunities SJ AI Labs can explore with ${i.title} businesses: ${i.opportunities.slice(0, 3).join(", ")}.`, path: `/industries/${i.slug}` });
}

export default function Page({ params }: { params: { slug: string } }) {
  const i = getIndustry(params.slug);
  if (!i) notFound();
  return (
    <>
      <PageHeader title={`AI opportunities we can explore in ${i.title}`} intro="Starting points for a conversation, not a claim of sector track record.">
        <ButtonLink href="/ai-discovery">Start an AI Discovery</ButtonLink>
      </PageHeader>
      <Section>
        <SectionHeading title="Where AI might help" />
        <CheckList items={i.opportunities} />
        {i.regulated && (
          <div className="mt-10 max-w-3xl">
            <Notice>{i.title} is a regulated field. We have not established specialised regulatory expertise here. We would scope compliance and data requirements with you and your own advisers before building anything.</Notice>
          </div>
        )}
      </Section>
      <FinalCta />
    </>
  );
}
