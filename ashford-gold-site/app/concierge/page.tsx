export default function ConciergePage() {
  return (
    <div className="container-x py-12 grid gap-6">
      <h1 className="h2">Concierge</h1>
      <p className="dek">Secure message. Signal/WhatsApp deep links. PIK office meeting by request.</p>
      <div className="grid md:grid-cols-2 gap-6">
        <form className="card p-6 grid gap-3" action="/api/concierge" method="post">
          <label className="grid gap-1">
            <span className="text-sm text-ag-slate">Your Message</span>
            <textarea name="message" required className="rounded-2xl bg-ag-black border border-white/10 px-4 py-2 h-32" />
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-ag-slate">Email</span>
            <input type="email" name="email" required className="rounded-2xl bg-ag-black border border-white/10 px-4 py-2" />
          </label>
          <button className="btn btn-gold">Send Securely</button>
        </form>
        <div className="card p-6">
          <div className="meta">Direct</div>
          <ul className="mt-3 grid gap-2">
            <li><a href="https://wa.me/0000000000" className="underline">WhatsApp</a> (placeholder)</li>
            <li><a href="https://signal.me/#p/0000000000" className="underline">Signal</a> (placeholder)</li>
            <li>Calendar request via email upon acceptance</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
