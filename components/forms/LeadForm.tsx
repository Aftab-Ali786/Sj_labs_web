"use client";
import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/track";

export type FieldDef = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "url" | "textarea" | "select" | "file" | "checkbox";
  required?: boolean;
  options?: readonly string[];
  autoComplete?: string;
  hint?: string;
  full?: boolean;
  accept?: string;
  placeholder?: string;
};

type Status = "idle" | "loading" | "success" | "error";

export function LeadForm({ endpoint, fields, submitLabel, successTitle, successBody, event, turnstileSiteKey }: {
  endpoint: string; fields: FieldDef[]; submitLabel: string; successTitle: string; successBody: string; event: string; turnstileSiteKey?: string;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [started, setStarted] = useState("");
  useEffect(() => setStarted(String(Date.now())), []);

  const focusFirstError = (errs: Record<string, string>) => {
    const first = fields.find((f) => errs[f.name]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("fill_ms", String(started ? Date.now() - Number(started) : 0));
    const local: Record<string, string> = {};
    for (const f of fields) {
      if (!f.required) continue;
      const v = data.get(f.name);
      const empty = f.type === "file" ? !(v instanceof File) || v.size === 0 : f.type === "checkbox" ? v !== "on" : !String(v ?? "").trim();
      if (empty) local[f.name] = f.type === "checkbox" ? "Please tick this box to continue." : f.type === "file" ? `Attach ${f.label.toLowerCase()}.` : `Enter ${f.label.toLowerCase()}.`;
    }
    if (Object.keys(local).length) { setErrors(local); setStatus("error"); setMessage("Please fix the highlighted fields."); focusFirstError(local); return; }

    setStatus("loading"); setErrors({}); setMessage("");
    try {
      const res = await fetch(endpoint, { method: "POST", body: data });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: Record<string, string> };
      if (res.ok && json.ok) { setStatus("success"); track(event); form.reset(); return; }
      if (json.errors) { setErrors(json.errors); focusFirstError(json.errors); }
      setStatus("error");
      setMessage(json.message || "Something went wrong. Please try again in a moment.");
      (window as unknown as { turnstile?: { reset: () => void } }).turnstile?.reset();
    } catch {
      setStatus("error");
      setMessage("We couldn't reach the server. Check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="card">
        <h2 className="text-2xl font-semibold">{successTitle}</h2>
        <p className="mt-3 text-muted">{successBody}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-describedby="form-status">
      {fields.map((f) => {
        const id = `f-${f.name}`;
        const err = errors[f.name];
        const common = { id, name: f.name, required: f.required, "aria-invalid": err ? true : undefined, "aria-describedby": [err ? `${id}-err` : "", f.hint ? `${id}-hint` : ""].filter(Boolean).join(" ") || undefined } as const;
        return (
          <div key={f.name} className={f.full || f.type === "textarea" || f.type === "checkbox" ? "sm:col-span-2" : ""}>
            {f.type === "checkbox" ? (
              <label className="flex items-start gap-3 text-base">
                <input type="checkbox" {...common} className="mt-1 h-5 w-5 shrink-0 accent-[var(--accent)]" />
                <span>{f.label}</span>
              </label>
            ) : (
              <>
                <label htmlFor={id} className="mb-1.5 block text-base font-medium">
                  {f.label}{f.required ? <span aria-hidden> *</span> : <span className="font-normal text-muted"> (optional)</span>}
                </label>
                {f.type === "textarea" ? (
                  <textarea {...common} rows={5} className="field" placeholder={f.placeholder} />
                ) : f.type === "select" ? (
                  <select {...common} className="field" defaultValue="">
                    <option value="">{f.required ? "Select…" : "Prefer not to say"}</option>
                    {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : f.type === "file" ? (
                  <input type="file" {...common} accept={f.accept} className="field file:mr-4 file:rounded file:border-0 file:bg-paper-2 file:px-3 file:py-1.5" />
                ) : (
                  <input type={f.type} {...common} autoComplete={f.autoComplete} placeholder={f.placeholder} className="field" />
                )}
              </>
            )}
            {f.hint && <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">{f.hint}</p>}
            {err && <p id={`${id}-err`} className="mt-1.5 text-sm font-medium text-red-700">{err}</p>}
          </div>
        );
      })}

      {/* Spam traps: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this empty<input type="text" name="hp_field" tabIndex={-1} autoComplete="off" /></label>
      </div>
      
      {turnstileSiteKey && (
        <div className="sm:col-span-2">
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} />
        </div>
      )}

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === "loading"}>
          {status === "loading" ? "Sending…" : submitLabel}
        </button>
        <p id="form-status" role={status === "error" ? "alert" : "status"} aria-live="polite" className={`mt-3 text-base ${status === "error" ? "font-medium text-red-700" : "text-muted"}`}>
          {status === "error" ? message : ""}
        </p>
      </div>
    </form>
  );
}
