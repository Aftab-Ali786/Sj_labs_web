import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CardItem { title: string; text?: string; href?: string; badge?: ReactNode; extra?: ReactNode }

export function CardGrid({ items, dark, cols = 3 }: { items: CardItem[]; dark?: boolean; cols?: 2 | 3 | 4 }) {
  const grid = cols === 2 ? "md:grid-cols-2" : cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <ul className={cn("grid gap-4 md:gap-5", grid)}>
      {items.map((it) => {
        const inner = (
          <>
            {it.badge && <div className="mb-3">{it.badge}</div>}
            <h3 className="text-xl font-semibold">{it.title}</h3>
            {it.text && <p className={cn("mt-2 leading-relaxed", dark ? "text-muted-dark" : "text-muted")}>{it.text}</p>}
            {it.extra}
          </>
        );
        const cls = cn(dark ? "card-dark" : "card", "h-full", it.href && (dark ? "block hover:border-accent-soft/60" : "block hover:border-accent/60"));
        return (
          <li key={it.title}>
            {it.href ? <Link href={it.href} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>}
          </li>
        );
      })}
    </ul>
  );
}
