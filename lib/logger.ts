// Structured logs without PII: never log message bodies, full emails or attachments.
export function log(level: "info" | "warn" | "error", event: string, meta: Record<string, unknown> = {}) {
  const line = JSON.stringify({ t: new Date().toISOString(), level, event, ...meta });
  (level === "error" ? console.error : level === "warn" ? console.warn : console.log)(line);
}
export const maskEmail = (e: string) => (e.includes("@") ? `***@${e.split("@")[1]}` : "***");
