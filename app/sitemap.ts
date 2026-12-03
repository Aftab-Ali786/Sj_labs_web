import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";
import { services } from "@/content/en/services";
import { industries } from "@/content/en/industries";
import { posts } from "@/content/en/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = ["/", "/services", "/ai-discovery", "/industries", "/global", "/talent", "/ai-lab", "/case-studies", "/technology", "/process", "/trust", "/responsible-ai", "/security", "/about", "/careers", "/partners", "/blog", "/resources", "/contact", "/book", "/roadmap"];
  return [
    ...staticPaths.map((p) => ({ url: abs(p), lastModified: now, changeFrequency: "monthly" as const, priority: p === "/" ? 1 : p === "/ai-discovery" ? 0.9 : 0.7 })),
    ...services.map((s) => ({ url: abs(`/services/${s.slug}`), lastModified: now, priority: 0.8 })),
    ...industries.map((i) => ({ url: abs(`/industries/${i.slug}`), lastModified: now, priority: 0.5 })),
    ...posts.filter((p) => !p.draft).map((p) => ({ url: abs(`/blog/${p.slug}`), lastModified: new Date(p.date), priority: 0.6 })),
  ];
}
