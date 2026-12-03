import Link from "next/link";
import { site } from "@/lib/site";
import { legalDocs } from "@/content/en/legal";

const cols = [
  { title: "Company", links: [["/about", "About"], ["/talent", "Talent vision"], ["/careers", "Careers"], ["/partners", "Build with us"], ["/blog", "Insights"], ["/resources", "Resources"]] },
  { title: "Work with us", links: [["/ai-discovery", "AI Discovery"], ["/services", "Services"], ["/industries", "Industries"], ["/ai-lab", "AI Lab"], ["/case-studies", "Case studies"], ["/book", "Book a call"], ["/contact", "Contact"]] },
  { title: "Trust", links: [["/trust", "How we earn trust"], ["/responsible-ai", "Responsible AI"], ["/security", "Security"], ["/technology", "Technology"], ["/global", "Global"]] },
];

export function Footer() {
  return (
    <footer className="bg-ink pb-24 pt-16 text-white on-dark md:pb-12">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <p className="font-display text-xl font-semibold">SJ AI Labs</p>
            <p className="mt-3 max-w-xs text-muted-dark">Built in India for global businesses.</p>
            {site.contactEmail && <a className="mt-4 inline-block underline underline-offset-4" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>}
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Social profiles">
              {site.social.map((s) => (
                <li key={s.key}>
                  {s.url ? (
                    <a href={s.url} rel="noopener noreferrer me" target="_blank" className="underline-offset-4 hover:underline">{s.label}</a>
                  ) : (
                    <span className="text-muted-dark" title="Official account coming soon">{s.label} <span className="text-sm">(soon)</span></span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-base font-semibold text-white">{c.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {c.links.map(([href, label]) => (
                  <li key={href}><Link href={href} className="text-muted-dark hover:text-white">{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-line-dark pt-8 text-sm text-muted-dark md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} SJ AI Labs. An early-stage company.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Legal">
            {legalDocs.map((d) => (
              <li key={d.slug}><Link href={`/legal/${d.slug}`} className="hover:text-white">{d.title}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
