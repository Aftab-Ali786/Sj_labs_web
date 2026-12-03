import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PageHeader, Section, StatusBadge } from "@/components/ui";
import { categories, posts, slugify } from "@/content/en/blog";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { site } from "@/lib/site";

export const metadata = buildMetadata({ title: "Insights on AI agents, automation and engineering", description: "Articles from SJ AI Labs on AI agents, AI automation, generative AI, AI engineering, AI security and AI in India.", path: "/blog" });

export default function Page() {
  return (
    <>
      <PageHeader title="Insights" intro="Notes on building AI systems. The articles below are demo drafts until real ones replace them." />
      <Section>
        <ul className="mb-12 flex flex-wrap gap-2" aria-label="Categories">
          {categories.map((c) => <li key={c}><Link href={`/blog/category/${slugify(c)}`} className="inline-block rounded-full border border-line bg-white px-4 py-2 hover:border-accent">{c}</Link></li>)}
        </ul>
        <ul className="grid gap-4">
          {posts.map((p) => (
            <li key={p.slug} className="card">
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted"><span>{p.category}</span>{p.draft && <StatusBadge status="developing" text="Demo draft" />}</div>
              <h2 className="mt-2 text-2xl font-semibold"><Link href={`/blog/${p.slug}`} className="hover:text-accent">{p.title}</Link></h2>
              <p className="mt-2 text-muted">{p.excerpt}</p>
            </li>
          ))}
        </ul>
      </Section>
      {site.newsletterEnabled && <Section tone="soft"><div className="max-w-xl"><h2 className="mb-6 text-3xl font-semibold">Get AI Insights</h2><NewsletterForm /></div></Section>}
    </>
  );
}
