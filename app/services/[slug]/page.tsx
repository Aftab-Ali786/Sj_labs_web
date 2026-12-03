import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getService, services } from "@/content/en/services";
import { buildMetadata, breadcrumbLd } from "@/lib/seo";
import { abs, site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink, CheckList, PageHeader, Section, SectionHeading, StatusBadge } from "@/components/ui";
import { FinalCta } from "@/components/sections/FinalCta";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  if (!s) return {};
  return buildMetadata({ title: `${s.title} services`, description: s.summary, path: `/services/${s.slug}` });
}

export default function Page({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) notFound();
  const ld = {
    "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.summary,
    provider: { "@type": "Organization", name: site.name, url: site.url }, areaServed: "Worldwide (remote)", url: abs(`/services/${s.slug}`),
  };
  return (
    <>
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }])} />
      <PageHeader title={s.title} intro={s.summary}>
        {s.status !== "now" && <StatusBadge status={s.status} dark />}
        <ButtonLink href="/ai-discovery">Start an AI Discovery</ButtonLink>
      </PageHeader>
      <Section>
        <SectionHeading title="What this covers" />
        <CheckList items={s.items} />
        <div className="card mt-12 max-w-3xl">
          <h2 className="text-xl font-semibold">An example of the kind of thing this can look like</h2>
          <p className="mt-2 text-muted">{s.forExample}</p>
          <p className="mt-3 text-sm text-muted">Illustrative only. It is not a description of a past client project.</p>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
