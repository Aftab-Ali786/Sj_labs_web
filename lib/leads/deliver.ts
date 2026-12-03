import { randomUUID } from "crypto";
import { log } from "../logger";
import type { DeliveryAdapter, Lead, LeadType } from "./types";
import { emailAdapter } from "./adapters/email";
import { webhookAdapter } from "./adapters/webhook";
import { consoleAdapter } from "./adapters/console";

const adapters: DeliveryAdapter[] = [emailAdapter, webhookAdapter, consoleAdapter];

export function newLead(type: LeadType, data: Record<string, string>, attachment?: Lead["attachment"]): Lead {
  return { id: randomUUID(), type, receivedAt: new Date().toISOString(), data, attachment };
}

/** Returns ok=false if nothing could accept the lead, so the UI never claims success falsely. */
export async function deliverLead(lead: Lead): Promise<{ ok: boolean; configured: boolean }> {
  const active = adapters.filter((a) => a.enabled());
  if (active.length === 0) {
    log("error", "lead.no_adapter_configured", { type: lead.type, id: lead.id });
    return { ok: false, configured: false };
  }
  const results = await Promise.allSettled(active.map((a) => a.send(lead)));
  results.forEach((r, i) => r.status === "rejected" && log("error", "lead.adapter_failed", { adapter: active[i].name, id: lead.id, reason: String((r.reason as Error)?.message ?? r.reason) }));
  const ok = results.some((r) => r.status === "fulfilled");
  log(ok ? "info" : "error", "lead.processed", { type: lead.type, id: lead.id, adapters: active.map((a) => a.name) });
  return { ok, configured: true };
}
