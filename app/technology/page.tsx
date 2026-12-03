import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui";
import { Technology } from "@/components/sections/Technology";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({ title: "Technology and engineering stack", description: "The AI, backend, frontend, data and infrastructure technologies SJ AI Labs builds with: LLMs, RAG, agents, Python, FastAPI, Node.js, TypeScript, React, Next.js and more.", path: "/technology" });

export default function Page() {
  return (<><PageHeader title="Technology" intro="Modern, portable tools chosen for the problem." /><Technology /><FinalCta /></>);
}
