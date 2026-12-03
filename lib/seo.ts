import type { Metadata } from "next";
import { site, abs } from "./site";

export function buildMetadata(opts: {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
  absoluteTitle?: boolean;
}): Metadata {
  const { title, description, path = "/", noindex = false, absoluteTitle = false } = opts;
  const url = abs(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { title: fullTitle, description, url, siteName: site.name, type: "website", locale: "en_IN" },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  founder: { "@type": "Person", name: site.founder.name },
  areaServed: "Worldwide (remote)",
  sameAs: site.social.filter((s) => s.url).map((s) => s.url),
  // No address, employee count or founding date is published until confirmed.
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  inLanguage: "en",
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});
