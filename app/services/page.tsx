import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui";
import { ButtonLink } from "@/components/ui";
import { Services } from "@/components/sections/Services";
import { Engagements } from "@/components/sections/Engagements";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({ title: "AI services: agents, automation, generative AI and product engineering", description: "AI agents, AI automation, generative AI and RAG, AI product engineering, transformation, evaluation, security and managed services from SJ AI Labs.", path: "/services" });

export default function Page() {
  return (
    <>
      <PageHeader title="AI services" intro="We build agents, automation and AI products, and help you decide what is worth building first.">
        <ButtonLink href="/ai-discovery">Start an AI Discovery</ButtonLink>
      </PageHeader>
      <Services all tone="light" />
      <Engagements />
      <FinalCta />
    </>
  );
}
