import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const payload = {
    name: String(form.get("name") || ""),
    email: String(form.get("email") || ""),
    ref: String(form.get("ref") || ""),
    consent: !!form.get("consent"),
    ts: new Date().toISOString()
  };
  if (!payload.name || !payload.email || !payload.consent) {
    return NextResponse.redirect(new URL("/invitation?error=missing", req.url));
  }
  const url = process.env.CRM_WEBHOOK_URL;
  if (url) {
    await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      .catch(() => {});
  }
  return NextResponse.redirect(new URL("/invitation?ok=1", req.url));
}
