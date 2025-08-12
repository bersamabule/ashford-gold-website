import { NextRequest, NextResponse } from "next/server";
import { verifyDownloadToken } from "@/lib/gatefile";
import fs from "node:fs";
import path from "node:path";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token") || "";
  const v = verifyDownloadToken(token);
  if (!v.ok) {
    return new NextResponse("Link invalid or expired.", { status: 403 });
  }
  const filePath = path.join(process.cwd(), "public", "proof", "gatefile-sample.svg");
  if (!fs.existsSync(filePath)) {
    return new NextResponse("Sample not available.", { status: 404 });
  }
  const file = fs.readFileSync(filePath);
  return new NextResponse(file, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Content-Disposition": "attachment; filename=gatefile-sample.svg"
    }
  });
}
