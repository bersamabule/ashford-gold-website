export default function AboutPage() {
  return (
    <div className="container-x py-12 grid gap-6">
      <h1 className="h2">About</h1>
      <div className="card p-6">
        <div className="meta">Founding Story</div>
        <p className="mt-1">Ashford Gold was founded to deliver decision-grade proof of capability in a fractured world.</p>
      </div>
      <div className="card p-6">
        <div className="meta">Manifesto</div>
        <p className="mt-1">“In a fractured world, we build what cannot be broken.”</p>
      </div>
      <div className="card p-6">
        <div className="meta">Principles</div>
        <ul className="list-disc pl-6 mt-2">
          <li>Proof over promises</li>
          <li>Integrity under scrutiny</li>
          <li>Craft, discretion, outcomes</li>
        </ul>
      </div>
    </div>
  );
}
