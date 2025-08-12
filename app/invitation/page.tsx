export default function InvitationPage() {
  return (
    <div className="container-x py-12 grid gap-6">
      <h1 className="h2">Eight families. One standard.</h1>
      <p className="dek">Spaces open by invitation. Join the waitlist to be considered.</p>
      <form className="card p-6 grid gap-3 max-w-xl" action="/api/invite" method="post">
        <label className="grid gap-1">
          <span className="text-sm text-ag-slate">Name</span>
          <input name="name" required className="rounded-2xl bg-ag-black border border-white/10 px-4 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-ag-slate">Email</span>
          <input type="email" name="email" required className="rounded-2xl bg-ag-black border border-white/10 px-4 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-ag-slate">Referral Code (optional)</span>
          <input name="ref" className="rounded-2xl bg-ag-black border border-white/10 px-4 py-2" />
        </label>
        <label className="flex gap-2 items-start text-sm">
          <input type="checkbox" name="consent" required className="mt-1"/>
          <span>I consent to the processing of my data for the purpose of evaluation in line with the <a href="/privacy" className="underline">Privacy Policy</a>.</span>
        </label>
        <button className="btn btn-gold">Join Waitlist</button>
      </form>
      <p className="text-ag-slate text-sm">Capacity is capped at eight families; if full, you will be placed on a waitlist.</p>
    </div>
  );
}
