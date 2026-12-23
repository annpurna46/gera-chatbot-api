import { NextResponse, type NextRequest } from "next/server";

/**
 * Server-side proxy to the CMS lead API (POST /wp-json/gera/v1/leads).
 * The CMS API key never reaches the browser; the visitor IP is forwarded so
 * the CMS can rate-limit and hash it.
 */

const ALLOWED_TYPES = new Set(["report_download", "newsletter"]);
const ALLOWED_FIELDS = new Set(["name", "phone", "email", "report", "website"]);

type LeadBody = {
  type?: unknown;
  fields?: Record<string, unknown>;
  consent?: { granted?: unknown };
  pageUri?: unknown;
};

export async function POST(request: NextRequest) {
  const apiUrl = process.env.GERA_CMS_URL;
  const apiKey = process.env.GERA_API_KEY;
  if (!apiUrl || !apiKey) {
    console.error("Lead proxy: GERA_CMS_URL or GERA_API_KEY is not set");
    return NextResponse.json({ message: "Form is temporarily unavailable. Please try again later." }, { status: 503 });
  }

  let body: LeadBody;
  try {
    body = (await request.json()) as LeadBody;
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const type = typeof body.type === "string" ? body.type : "";
  if (!ALLOWED_TYPES.has(type)) {
    return NextResponse.json({ message: "Unknown form." }, { status: 400 });
  }

  const fields: Record<string, string> = {};
  for (const [key, value] of Object.entries(body.fields ?? {})) {
    if (ALLOWED_FIELDS.has(key) && typeof value === "string") fields[key] = value.slice(0, 191);
  }

  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";

  try {
    const res = await fetch(`${apiUrl.replace(/\/$/, "")}/wp-json/gera/v1/leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Gera-Key": apiKey,
        ...(forwardedFor ? { "X-Forwarded-For": forwardedFor } : {}),
      },
      body: JSON.stringify({
        type,
        fields,
        consent: {
          granted: body.consent?.granted === true,
          version: process.env.GERA_CONSENT_VERSION ?? "1.0",
          purposes: ["enquiry_contact"],
        },
        pageUri: typeof body.pageUri === "string" ? body.pageUri.slice(0, 255) : "",
        referrer: request.headers.get("referer") ?? "",
        userAgent: request.headers.get("user-agent") ?? "",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    const data = (await res.json().catch(() => ({}))) as { message?: string; status?: string };
    if (!res.ok) {
      return NextResponse.json({ message: data.message ?? "We could not save your details. Please try again." }, { status: res.status });
    }
    return NextResponse.json({ ok: true, status: data.status ?? "complete" });
  } catch (error) {
    console.error("Lead proxy error:", error instanceof Error ? error.message : error);
    return NextResponse.json({ message: "We could not reach our server. Please try again." }, { status: 502 });
  }
}
