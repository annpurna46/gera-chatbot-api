export type LeadResult = { ok: true } | { ok: false; message: string };

/** Browser-side submit to our own /api/leads proxy. */
export async function submitLead(type: "report_download" | "newsletter", fields: Record<string, string>, consent: boolean): Promise<LeadResult> {
  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, fields, consent: { granted: consent }, pageUri: window.location.pathname }),
    });
    const data = (await res.json().catch(() => ({}))) as { message?: string };
    return res.ok ? { ok: true } : { ok: false, message: data.message ?? "Something went wrong. Please try again." };
  } catch {
    return { ok: false, message: "Network error. Please check your connection and try again." };
  }
}

export const isValidIndianPhone = (v: string) => /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ""));
export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
