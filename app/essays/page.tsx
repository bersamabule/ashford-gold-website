import Link from "next/link";
import fs from "node:fs";
import path from "node:path";

export const dynamic = "force-static";

type Essay = { slug: string; title: string; dek: string; date: string };

function getEssays(): Essay[] {
  const dir = path.join(process.cwd(), "content", "essays");
  const files = fs.readdirSync(dir).filter(f => f.endsWith(".json"));
  return files.map(f => {
    const data = JSON.parse(fs.readFileSync(path.join(dir, f), "utf-8"));
    return { slug: data.slug, title: data.title, dek: data.dek, date: data.date } as Essay;
  });
}

export default function EssaysPage() {
  const essays = getEssays();
  return (
    <div className="container-x py-12">
      <h1 className="h2">Essays</h1>
      <p className="dek mt-3">Long-form thought leadership.</p>
      <div className="grid gap-6 mt-8">
        {essays.map(e => (
          <Link key={e.slug} href={`/essays/${e.slug}`} className="card p-6 hover:border-ag-gold border border-transparent">
            <div className="meta">{new Date(e.date).toLocaleDateString()}</div>
            <div className="mt-1 text-lg font-semibold">{e.title}</div>
            <div className="text-ag-slate mt-1">{e.dek}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
