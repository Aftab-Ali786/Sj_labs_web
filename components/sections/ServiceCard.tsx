import Link from "next/link";
import { StatusBadge } from "@/components/ui";
import type { Service } from "@/content/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}`} className="card block h-full hover:border-accent/60">
      {service.status !== "now" && <div className="mb-3"><StatusBadge status={service.status} /></div>}
      <h3 className="text-xl font-semibold">{service.title}</h3>
      <p className="mt-2 leading-relaxed text-muted">{service.short}</p>
    </Link>
  );
}
