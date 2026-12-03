import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui";
import { Roadmap } from "@/components/sections/Roadmap";

export const metadata = buildMetadata({ title: "Roadmap: now, next and future", description: "What SJ AI Labs does now, what it is building toward and the long-term vision, without unrealistic dates.", path: "/roadmap" });
export default function Page() { return (<><PageHeader title="Roadmap" intro="Now, next and future." /><Roadmap withStages /></>); }
