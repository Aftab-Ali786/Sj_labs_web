import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLegal, legalDocs, legalNotice } from "@/content/en/legal";
import { buildMetadata } from "@/lib/seo";
import { Notice, PageHeader, Section } from "@/components/ui";

export const dynamicParams = false;
export const generateStaticParams = () => legalDocs.map((d) => ({ slug: d.slug }));

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const d = getLegal(params.slug);
  return d ? buildMetadata({ title: d.title, description: d.summary, path: `/legal/${d.slug}`, noindex: true }) : {};
}

export default function Page({ params }: { params: { slug: string } }) {
  const d = getLegal(params.slug);
  if (!d) notFound();
  return (
    <>
      <PageHeader title={d.title} intro={d.summary} />
      <Section>
        <div className="max-w-prose space-y-8">
          <Notice>{legalNotice}</Notice>
          {d.sections.map((s) => (
            <div key={s.h}><h2 className="text-xl font-semibold">{s.h}</h2><p className="mt-1 text-muted">{s.p}</p></div>
          ))}
        </div>
      </Section>
    </>
  );
}
