import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const payload = {
    email: String(form.get("email") || ""),
    message: String(form.get("message") || ""),
    ts: new Date().toISOString()
  };
  if (!payload.email || !payload.message) {
    return NextResponse.redirect(new URL("/concierge?error=missing", req.url));
  }
  const url = process.env.CRM_WEBHOOK_URL;
  if (url) {
    await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      .catch(() => {});
  }
  return NextResponse.redirect(new URL("/concierge?ok=1", req.url));
}
