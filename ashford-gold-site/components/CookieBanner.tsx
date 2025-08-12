"use client";

import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = window.localStorage.getItem("ag-pdp-consent");
    if (!seen) setOpen(true);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-ag-ink text-ag-ivory p-4 rounded-2xl shadow-soft max-w-3xl w-[95%] border border-white/10">
      <div className="text-sm">
        We use minimal analytics and store only what is necessary to provide our service, in line with Indonesia’s UU 27/2022 (PDP).{" "}
        <a href="/privacy" className="underline">Read Privacy</a>.
      </div>
      <div className="mt-3 flex gap-2 justify-end">
        <button className="btn btn-outline" onClick={() => setOpen(false)}>Close</button>
        <button className="btn btn-gold" onClick={() => { localStorage.setItem("ag-pdp-consent", "1"); setOpen(false); }}>I Understand</button>
      </div>
    </div>
  );
}
