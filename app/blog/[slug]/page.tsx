import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/content/en/blog";
import { buildMetadata } from "@/lib/seo";
import { abs, site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Notice, PageHeader, Section } from "@/components/ui";
import { FinalCta } from "@/components/sections/FinalCta";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = posts.find((x) => x.slug === params.slug);
  if (!p) return {};
  return buildMetadata({ title: p.title, description: p.excerpt, path: `/blog/${p.slug}`, noindex: p.draft });
}

export default function Page({ params }: { params: { slug: string } }) {
  const p = posts.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: p.title, datePublished: p.date, author: { "@type": "Person", name: site.founder.name }, publisher: { "@type": "Organization", name: site.name }, mainEntityOfPage: abs(`/blog/${p.slug}`) };
  return (
    <>
      {!p.draft && <JsonLd data={ld} />}
      <PageHeader title={p.title} intro={p.category} />
      <Section>
        <article className="max-w-prose space-y-5 text-lg leading-relaxed">
          {p.draft && <Notice>Demo draft. This is placeholder content that shows the layout. It is not published editorial content.</Notice>}
          {p.body.map((t, i) => <p key={i}>{t}</p>)}
          <p><Link href="/blog" className="text-accent underline underline-offset-4">All insights</Link></p>
        </article>
      </Section>
      <FinalCta />
    </>
  );
}
