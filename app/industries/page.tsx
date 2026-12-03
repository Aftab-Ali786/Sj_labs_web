import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui";
import { Industries } from "@/components/sections/Industries";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({ title: "Industries: AI opportunities we can explore", description: "AI opportunities SJ AI Labs can explore with businesses in SaaS, e-commerce, real estate, education, logistics, manufacturing, professional services, fintech, healthtech, travel, retail and startups.", path: "/industries" });

export default function Page() {
  return (<><PageHeader title="Industries" intro="Where AI could help, and where we would like to learn alongside you." /><Industries /><FinalCta /></>);
}
