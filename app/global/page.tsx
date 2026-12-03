import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui";
import { GlobalSection } from "@/components/sections/GlobalSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({ title: "Built in India. Ready for the world.", description: "SJ AI Labs is an India-based AI engineering company with a global customer mindset, working remotely with international businesses.", path: "/global" });

export default function Page() {
  return (<><PageHeader title="Built in India. Ready for the world." intro="An India-born AI company, working remotely with businesses anywhere." /><GlobalSection full /><FinalCta /></>);
}
