"use client";
import { useEffect } from "react";
import { track } from "@/lib/track";

// One delegated listener: any element with data-track="event" (+ optional data-track-label) is counted.
export function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (el) track(el.dataset.track!, el.dataset.trackLabel);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
