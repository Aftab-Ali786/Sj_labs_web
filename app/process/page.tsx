import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui";
import { Process } from "@/components/sections/Process";
import { Engagements } from "@/components/sections/Engagements";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({ title: "Our process: discover, define, design, build, test, deploy, operate", description: "How SJ AI Labs takes an AI idea from first conversation to a monitored production system.", path: "/process" });

export default function Page() {
  return (<><PageHeader title="Our process" intro="Clear stages, written scope and visible progress." /><Process tone="light" /><Engagements /><FinalCta /></>);
}
