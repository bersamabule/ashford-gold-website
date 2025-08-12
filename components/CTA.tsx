// components/CTA.tsx
import Link from "next/link";
import type { Route } from "next";

export default function CTA({ href, label }: { href: Route; label: string }) {
  return (
    <div className="card p-8 md:p-10 flex items-center justify-between gap-4 flex-col md:flex-row">
      <div>
        <h3 className="h2">Begin where truth begins.</h3>
        <p className="dek mt-2">Private Diagnostic intake. We accept a limited number of families.</p>
      </div>
      <Link href={href} className="btn btn-gold">{label}</Link>
    </div>
  );
}
