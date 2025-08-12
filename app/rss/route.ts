import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

export async function GET() {
  const base = process.env.AG_SITE_URL || "http://localhost:3000";
  const dir = path.join(process.cwd(), "content", "essays");
  const files = fs.readdirSync(dir).filter(f => f.endsWith(".json"));
  const items = files.map(f => JSON.parse(fs.readFileSync(path.join(dir, f), "utf-8")));
  const xmlItems = items.map((i: any) => `
    <item>
      <title><![CDATA[${i.title}]]></title>
      <link>${base}/essays/${i.slug}</link>
      <pubDate>${new Date(i.date).toUTCString()}</pubDate>
      <description><![CDATA[${i.dek}]]></description>
      <guid>${base}/essays/${i.slug}</guid>
    </item>
  `).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0">
    <channel>
      <title>Ashford Gold — Essays</title>
      <link>${base}</link>
      <description>Long-form thought leadership</description>
      ${xmlItems}
    </channel>
  </rss>`;

  return new NextResponse(xml, { headers: { "Content-Type": "application/rss+xml" }});
}
