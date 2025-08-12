import Link from "next/link";

export default function DiagnosticsPage() {
  return (
    <div className="container-x py-12">
      <h1 className="h2">Begin where truth begins.</h1>
      <p className="dek mt-3">Language, cognition, resilience. Bilingual debrief within 48h.</p>

      <div className="card p-6 mt-8 grid gap-6">
        <div>
          <h2 className="text-lg font-semibold">What we assess</h2>
          <ul className="list-disc pl-6 mt-2">
            <li>Language: accuracy, fluency, range</li>
            <li>Cognition: working memory, inference, executive control</li>
            <li>Resilience: challenge response, recovery, composure</li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Debrief</h2>
          <p className="text-ag-ivory/90">Bilingual (EN/ID or EN/ZH) within 48 hours. Written summary and next steps.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/invitation" className="btn btn-gold">Request Diagnostic</Link>
          <Link href="/concierge" className="btn btn-outline">Concierge</Link>
        </div>
      </div>
    </div>
  );
}
