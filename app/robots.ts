import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Non-production deployments should not be indexed; set NEXT_PUBLIC_SITE_URL to the real domain in production.
  const isLocal = abs("/").includes("localhost");
  return isLocal
    ? { rules: { userAgent: "*", disallow: "/" } }
    : { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/legal/"] }, sitemap: abs("/sitemap.xml") };
}
