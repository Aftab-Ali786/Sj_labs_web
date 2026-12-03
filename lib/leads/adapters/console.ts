import type { DeliveryAdapter, Lead } from "../types";

// Development only. Prints lead metadata locally; never enabled in production.
export const consoleAdapter: DeliveryAdapter = {
  name: "console",
  enabled: () => process.env.NODE_ENV !== "production",
  async send(lead: Lead) {
    console.log("[dev lead]", lead.type, lead.id, Object.keys(lead.data).join(","));
  },
};
