export type LeadType = "contact" | "career" | "newsletter";

export interface Lead {
  id: string;
  type: LeadType;
  receivedAt: string;
  data: Record<string, string>;
  attachment?: { filename: string; contentType: string; base64: string };
}

export interface DeliveryAdapter {
  name: string;
  enabled(): boolean;
  send(lead: Lead): Promise<void>;
}

// FUTURE (admin foundation): implement a `LeadStore` (Postgres/Prisma, Supabase, etc.) with
// save(lead), list({type, cursor}), get(id) and register it as another DeliveryAdapter.
