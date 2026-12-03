import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui";
import { TalentVision } from "@/components/sections/TalentVision";

export const metadata = buildMetadata({ title: "Building India's next generation of AI talent", description: "Our long-term vision: pathways for young people in India to learn AI, build AI systems, work with customers and eventually create their own companies.", path: "/talent" });

export default function Page() {
  return (<><PageHeader title="Building India's next generation of AI talent" intro="A long-term vision, labelled as one. We will publish programmes here only when they exist." /><TalentVision full /></>);
}
