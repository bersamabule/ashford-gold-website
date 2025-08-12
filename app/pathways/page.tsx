export default function PathwaysPage() {
  const items = [
    { name: "IELTS Band-8 Blueprint", out: "Target Band 8", msg: "Interview readiness included. No certificates; proof only." },
    { name: "TOEFL 100+ Interview Engine", out: "Target 100+", msg: "Speaking drills under scrutiny." },
    { name: "PTE 79+ Accelerator", out: "Target 79+", msg: "Automated scoring alignment." },
    { name: "Cambridge C1", out: "Target C1", msg: "Evidence of capability, not badges." },
    { name: "DET 130+", out: "Target 130+", msg: "Live verification embeds." },
  ];
  return (
    <div className="container-x py-12">
      <h1 className="h2">Named Pathways.</h1>
      <p className="dek mt-3">Switch by exam. All roads lead to verified performance.</p>
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        {items.map(it => (
          <div key={it.name} className="card p-6">
            <div className="meta">{it.name}</div>
            <div className="mt-2 text-ag-ivory/90">{it.out}</div>
            <div className="mt-2 text-ag-slate text-sm">{it.msg} <span className="italic">No certificates.</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}
