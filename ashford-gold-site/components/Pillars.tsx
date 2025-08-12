export default function Pillars() {
  const items = [
    { title: "Diagnostics", body: "Language, cognition, resilience. Bilingual debrief within 48h." },
    { title: "ARC Method", body: "Assess → Rehearse → Challenge. 36 hours to visible change." },
    { title: "Pathways", body: "Named outcomes: IELTS Band-8, TOEFL 100+, PTE 79+, and more." },
  ];
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {items.map((it) => (
        <div key={it.title} className="card p-6">
          <div className="meta">{it.title}</div>
          <div className="mt-2">{it.body}</div>
        </div>
      ))}
    </div>
  );
}
