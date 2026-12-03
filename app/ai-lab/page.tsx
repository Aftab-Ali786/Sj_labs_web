import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui";
import { AILab } from "@/components/sections/AILab";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({ title: "AI Lab: prototypes and technology experiments", description: "Prototypes and internal demonstrations from SJ AI Labs: support agents, research agents, RAG assistants, document intelligence and multi-agent systems.", path: "/ai-lab" });

export default function Page() {
  return (<><PageHeader title="AI Lab" intro="Prototypes and internal demonstrations. Not client work." /><AILab /><FinalCta /></>);
}
