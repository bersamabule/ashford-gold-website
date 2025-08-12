import { NextRequest, NextResponse } from "next/server";
import { createDownloadToken } from "@/lib/gatefile";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const email = (body?.email || "").trim();
  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
  }
  const token = createDownloadToken(email);
  const url = `${process.env.AG_SITE_URL || "http://localhost:3000"}/downloads?token=${token}`;
  return NextResponse.json({ url });
}
