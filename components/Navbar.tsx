"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/ai-lab", label: "AI Lab" },
  { href: "/talent", label: "Talent" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Insights" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname() ?? "";
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line-dark bg-ink/90 text-white backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight" aria-label="SJ AI Labs home">
          SJ AI Labs
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path.startsWith(l.href) ? "page" : undefined} className="text-base text-muted-dark hover:text-white aria-[current=page]:text-white">
              {l.label}
            </Link>
          ))}
          <Link href="/ai-discovery" data-track="cta_click" data-track-label="nav_discovery" className="btn-primary !min-h-[40px] !px-4 !py-2 !text-base">Start an AI Discovery</Link>
        </nav>
        <button type="button" className="flex h-12 w-12 items-center justify-center lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          <span aria-hidden className="relative block h-3 w-6">
            <span className={`absolute left-0 h-0.5 w-6 bg-white transition-transform ${open ? "top-1 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-6 bg-white transition-transform ${open ? "top-1 -rotate-45" : "top-2.5"}`} />
          </span>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-ink px-5 pb-10 pt-6 lg:hidden">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block border-b border-line-dark py-4 text-2xl font-medium">{l.label}</Link>
              </li>
            ))}
            <li><Link href="/contact" className="block border-b border-line-dark py-4 text-2xl font-medium">Contact</Link></li>
          </ul>
          <Link href="/ai-discovery" data-track="cta_click" data-track-label="mobile_nav_discovery" className="btn-primary mt-8 w-full">Start an AI Discovery</Link>
        </nav>
      )}
    </header>
  );
}
