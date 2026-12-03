import Script from "next/script";
import { AnalyticsEvents } from "./AnalyticsEvents";
import { ConsentGa4 } from "./ConsentGa4";

// Configurable, privacy-first. Default provider is "none". Plausible is cookieless.
// GA4 loads only after the visitor accepts (see ConsentGa4).
export function Analytics() {
  const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER || "none";
  if (provider === "plausible" && process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN) {
    return (
      <>
        <Script defer strategy="afterInteractive" data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN} src={process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.js"} />
        <AnalyticsEvents />
      </>
    );
  }
  if (provider === "ga4" && process.env.NEXT_PUBLIC_GA4_ID) {
    return (
      <>
        <ConsentGa4 id={process.env.NEXT_PUBLIC_GA4_ID} />
        <AnalyticsEvents />
      </>
    );
  }
  return null;
}
