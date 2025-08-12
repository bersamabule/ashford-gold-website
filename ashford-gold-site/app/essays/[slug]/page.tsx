import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";

export const dynamic = "force-static";

export function generateStaticParams() {
  const dir = path.join(process.cwd(), "content", "essays");
  const files = fs.readdirSync(dir).filter(f => f.endsWith(".json"));
  return files.map(f => ({ slug: JSON.parse(fs.readFileSync(path.join(dir, f), "utf-8")).slug }));
}

export default function EssayPage({ params }: { params: { slug: string }}) {
  const file = path.join(process.cwd(), "content", "essays", `${params.slug}.json`);
  if (!fs.existsSync(file)) return notFound();
  const data = JSON.parse(fs.readFileSync(file, "utf-8"));
  return (
    <div className="container-x py-12 prose prose-invert">
      <h1 className="h2">{data.title}</h1>
      <p className="text-ag-slate">{new Date(data.date).toLocaleDateString()}</p>
      <article className="mt-6">{data.body}</article>
    </div>
  );
}
