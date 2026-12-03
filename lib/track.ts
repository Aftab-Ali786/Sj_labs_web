declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Record<string, string> }) => void;
    gtag?: (...args: unknown[]) => void;
  }
}
// Sends only event names and non-personal labels. Never pass form contents here.
export function track(event: string, label?: string) {
  if (typeof window === "undefined") return;
  try {
    window.plausible?.(event, label ? { props: { label } } : undefined);
    window.gtag?.("event", event, label ? { label } : {});
  } catch {}
}
