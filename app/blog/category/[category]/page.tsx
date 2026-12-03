import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { categories, posts, slugify } from "@/content/en/blog";
import { buildMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/ui";

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ category: slugify(c) }));
const find = (slug: string) => categories.find((c) => slugify(c) === slug);

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const c = find(params.category);
  if (!c) return {};
  return buildMetadata({ title: `${c} insights`, description: `Articles on ${c} from SJ AI Labs.`, path: `/blog/category/${params.category}`, noindex: !posts.some((p) => p.category === c && !p.draft) });
}

export default function Page({ params }: { params: { category: string } }) {
  const c = find(params.category);
  if (!c) notFound();
  const list = posts.filter((p) => p.category === c);
  return (
    <>
      <PageHeader title={c} intro="Insights in this category." />
      <Section>
        {list.length === 0 ? <p className="text-lg text-muted">Nothing here yet. <Link className="text-accent underline underline-offset-4" href="/blog">Browse all insights</Link>.</p> : (
          <ul className="grid gap-4">{list.map((p) => <li key={p.slug} className="card"><h2 className="text-2xl font-semibold"><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2><p className="mt-2 text-muted">{p.excerpt}</p></li>)}</ul>
        )}
      </Section>
    </>
  );
}
