import { createHmac } from "crypto";
import type { DeliveryAdapter, Lead } from "../types";

// Generic CRM hook. Payload is signed (HMAC-SHA256) in `X-SJ-Signature` when LEADS_WEBHOOK_SECRET is set.
// Point it at HubSpot/Zoho/Salesforce middleware, Zapier, n8n, or your own API.
export const webhookAdapter: DeliveryAdapter = {
  name: "webhook",
  enabled: () => Boolean(process.env.LEADS_WEBHOOK_URL),
  async send(lead: Lead) {
    const { attachment, ...rest } = lead;
    const body = JSON.stringify({ ...rest, hasAttachment: Boolean(attachment) });
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (process.env.LEADS_WEBHOOK_SECRET) {
      headers["X-SJ-Signature"] = createHmac("sha256", process.env.LEADS_WEBHOOK_SECRET).update(body).digest("hex");
    }
    const res = await fetch(process.env.LEADS_WEBHOOK_URL!, { method: "POST", headers, body });
    if (!res.ok) throw new Error(`webhook responded ${res.status}`);
  },
};
