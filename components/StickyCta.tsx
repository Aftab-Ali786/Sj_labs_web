"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Mobile-only sticky call to action. Hidden where it would duplicate the page's own form.
export function StickyCta() {
  const path = usePathname() ?? "";
  if (["/contact", "/ai-discovery", "/book", "/careers"].some((p) => path.startsWith(p))) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-dark bg-ink/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <Link href="/ai-discovery" data-track="cta_click" data-track-label="sticky_discovery" className="btn-primary w-full">Start an AI Discovery</Link>
    </div>
  );
}
