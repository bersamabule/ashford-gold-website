import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const payload = {
    email: String(form.get("email") || ""),
    notes: String(form.get("notes") || ""),
    consent: !!form.get("consent"),
    ts: new Date().toISOString()
  };
  if (!payload.email || !payload.consent) {
    return NextResponse.redirect(new URL("/diagnostics?error=missing", req.url));
  }
  const url = process.env.CRM_WEBHOOK_URL;
  if (url) {
    await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      .catch(() => {});
  }
  return NextResponse.redirect(new URL("/diagnostics?ok=1", req.url));
}
