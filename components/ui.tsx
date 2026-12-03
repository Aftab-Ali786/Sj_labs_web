import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Status } from "@/content/types";

export function Section({ id, tone = "light", children, className }: { id?: string; tone?: "light" | "dark" | "soft"; children: ReactNode; className?: string }) {
  const bg = tone === "dark" ? "bg-ink text-white on-dark" : tone === "soft" ? "bg-paper-2 text-ink" : "bg-paper text-ink";
  return (
    <section id={id} className={cn("py-16 md:py-24", bg, className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionHeading({ title, intro, tone = "light", as: Tag = "h2" }: { title: string; intro?: ReactNode; tone?: "light" | "dark"; as?: "h1" | "h2" }) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <Tag className="text-3xl font-semibold leading-tight md:text-5xl">{title}</Tag>
      {intro && <p className={cn("mt-4 text-lg leading-relaxed md:text-xl", tone === "dark" ? "text-muted-dark" : "text-muted")}>{intro}</p>}
    </div>
  );
}

export function ButtonLink({ href, children, variant = "primary", label, className }: { href: string; children: ReactNode; variant?: "primary" | "ghost"; label?: string; className?: string }) {
  return (
    <Link href={href} data-track="cta_click" data-track-label={label ?? String(children)} className={cn(variant === "primary" ? "btn-primary" : "btn-ghost", className)}>
      {children}
    </Link>
  );
}

const statusText: Record<Status, string> = { now: "Available now", developing: "In development", future: "Long-term vision" };
export function StatusBadge({ status, text, dark }: { status: Status; text?: string; dark?: boolean }) {
  const tone = status === "now" ? (dark ? "border-accent-soft/50 text-accent-soft" : "border-accent/40 text-accent") : dark ? "border-line-dark text-muted-dark" : "border-line text-muted";
  return <span className={cn("inline-block rounded-full border px-2.5 py-0.5 text-sm font-medium", tone)}>{text ?? statusText[status]}</span>;
}

export function PageHeader({ title, intro, children }: { title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <header className="bg-ink pb-14 pt-32 text-white on-dark md:pb-20 md:pt-40">
      <div className="container-x">
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] md:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-dark md:text-xl">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  );
}

export function CheckList({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className={cn("mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full", dark ? "bg-accent-soft" : "bg-accent")} />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return <p role="note" className="rounded-md border border-amber-500/50 bg-amber-50 px-4 py-3 text-base text-amber-950">{children}</p>;
}
