import type { DeliveryAdapter, Lead } from "../types";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 150);

export const emailAdapter: DeliveryAdapter = {
  name: "email",
  enabled: () => Boolean(process.env.RESEND_API_KEY && process.env.LEADS_FROM_EMAIL && process.env.LEADS_TO_EMAIL),
  async send(lead: Lead) {
    const rows = Object.entries(lead.data)
      .filter(([k, v]) => v && !["hp_field", "form_started", "cf-turnstile-response"].includes(k))
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#555;vertical-align:top"><b>${esc(k)}</b></td><td style="padding:4px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
      .join("");
    const subjectName = oneLine(lead.data.fullName || lead.data.email || "unknown");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEADS_FROM_EMAIL,
        to: [process.env.LEADS_TO_EMAIL],
        reply_to: lead.data.email || undefined,
        subject: `[SJ AI Labs] New ${lead.type} — ${subjectName}`,
        html: `<table>${rows}</table><p style="color:#888">Lead ${lead.id} · ${lead.receivedAt}</p>`,
        attachments: lead.attachment
          ? [{ filename: lead.attachment.filename, content: lead.attachment.base64 }]
          : undefined,
      }),
    });
    if (!res.ok) throw new Error(`email provider responded ${res.status}`);
  },
};
