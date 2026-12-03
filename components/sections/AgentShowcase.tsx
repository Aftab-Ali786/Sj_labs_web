import type { CSSProperties } from "react";
import { pipeline } from "@/content/en/company";

// Hero visualisation: Business → Data → Intelligence → Agents → Automation → Human oversight → Outcome.
// Pure CSS animation (no JS); each node lights in turn; static when reduced motion is requested.
export function AgentShowcase() {
  return (
    <ol className="pipe relative mt-14 grid md:mt-20 md:grid-cols-7" aria-label="How an AI system fits into a business">
      {pipeline.map((p, i) => {
        const last = i === pipeline.length - 1;
        const oversight = p.title === "Human oversight";
        return (
          <li key={p.title} className="pipe-node relative flex gap-4 pb-7 md:block md:pb-0 md:pr-3" style={{ "--i": i } as CSSProperties}>
            {!last && <span aria-hidden className="absolute left-[11px] top-7 h-[calc(100%-1.5rem)] w-px bg-line-dark md:left-3 md:top-[11px] md:h-px md:w-full" />}
            <span aria-hidden className={`pipe-dot relative z-10 mt-1 block h-6 w-6 shrink-0 rounded-full border-2 border-[#4a4f61] bg-ink md:mt-0 ${oversight ? "outline outline-1 outline-offset-4 outline-accent-soft" : ""}`} />
            <div className="md:mt-5">
              <p className="font-display text-lg font-semibold leading-tight">{p.title}</p>
              <p className="mt-1 text-sm leading-snug text-muted-dark">{p.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
