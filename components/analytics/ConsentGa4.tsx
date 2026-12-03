"use client";
import Script from "next/script";
import { useEffect, useState } from "react";

const KEY = "sj_analytics_consent";

export function ConsentGa4({ id }: { id: string }) {
  const [choice, setChoice] = useState<"granted" | "denied" | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { setChoice((localStorage.getItem(KEY) as "granted" | "denied" | null) ?? null); } catch {}
    setReady(true);
  }, []);
  const save = (v: "granted" | "denied") => { try { localStorage.setItem(KEY, v); } catch {} setChoice(v); };

  return (
    <>
      {choice === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}</Script>
        </>
      )}
      {ready && choice === null && (
        <div role="dialog" aria-label="Analytics preference" className="fixed inset-x-3 bottom-20 z-50 max-w-md rounded-lg border border-line bg-white p-4 text-ink shadow-lg md:bottom-4 md:left-4">
          <p className="text-base">We use analytics to understand which pages help visitors. Allow it?</p>
          <div className="mt-3 flex gap-3">
            <button className="btn-primary !min-h-[44px]" onClick={() => save("granted")}>Allow</button>
            <button className="btn-ghost !min-h-[44px]" onClick={() => save("denied")}>No thanks</button>
          </div>
        </div>
      )}
    </>
  );
}
