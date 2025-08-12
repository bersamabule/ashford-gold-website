"use client";

import { useState } from "react";

export default function ProofPage() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [link, setLink] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLink(null);
    if (!email || !consent) {
      setError("Email and explicit consent are required.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/gatefile-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Request failed");
      setLink(data.url);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-x py-12">
      <h1 className="h2">Proof that travels.</h1>
      <p className="dek mt-3">Decision-grade evidence captured live—timestamped, proctored, independently verifiable. No certificates.</p>

      <div className="card p-6 mt-8">
        <h2 className="text-lg font-semibold">Verification flow</h2>
        <ul className="list-disc pl-6 mt-2 text-ag-ivory/90">
          <li>Live-task clips recorded with proctoring and timestamps</li>
          <li>Integrity ledger: task IDs, conditions, observer signatures</li>
          <li>Redacted public sample below; full access for clients on request</li>
        </ul>
        <div className="mt-6">
          <img src="/proof/gatefile-sample.svg" alt="Redacted GateFile sample" className="w-full rounded-2xl border border-white/10" />
        </div>
      </div>

      <div className="card p-6 mt-8">
        <h3 className="text-lg font-semibold">Get a download link (expires in 7 days)</h3>
        <form className="mt-4 grid gap-3 max-w-md" onSubmit={submit}>
          <label className="grid gap-1">
            <span className="text-sm text-ag-slate">Email</span>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="rounded-2xl bg-ag-black border border-white/10 px-4 py-2" placeholder="you@example.com" />
          </label>
          <label className="flex gap-2 items-start text-sm">
            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="mt-1"/>
            <span>I consent to receive a one-time, expiring link to a redacted GateFile sample and agree to data handling per the <a href="/privacy" className="underline">Privacy Policy</a>.</span>
          </label>
          <div className="flex gap-2">
            <button className="btn btn-gold" disabled={loading}>{loading ? "Generating..." : "Generate link"}</button>
            <a className="btn btn-outline" href="/invitation">Request Invite</a>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          {link && <p className="text-ag-signal text-sm break-all">Your link: <a className="underline" href={link}>{link}</a></p>}
        </form>
      </div>
    </div>
  );
}
