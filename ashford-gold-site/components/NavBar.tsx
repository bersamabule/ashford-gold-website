"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";

const links = [
  { href: "/", label: "Home" },
  { href: "/proof", label: "Proof" },
  { href: "/diagnostics", label: "Diagnostics" },
  { href: "/method", label: "Method (ARC)" },
  { href: "/pathways", label: "Pathways" },
  { href: "/essays", label: "Essays" },
  { href: "/about", label: "About" },
  { href: "/invitation", label: "Invitation" },
  { href: "/concierge", label: "Concierge" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-ag-ink/90 backdrop-blur supports-[backdrop-filter]:bg-ag-ink/70">
      <div className="container-x flex items-center justify-between h-14">
        <Link href="/" className="text-ag-gold font-display text-lg tracking-tight">Ashford Gold</Link>
        <nav className="hidden md:flex gap-6" aria-label="Primary">
          {links.map(l => (
            <Link key={l.href} href={l.href} className="text-sm text-ag-ivory/90 hover:text-ag-gold">{l.label}</Link>
          ))}
        </nav>
        <div className="md:hidden">
          <button aria-label="Open menu" onClick={() => setOpen(v => !v)} className="btn btn-outline px-3 py-2">Menu</button>
        </div>
      </div>
      <div className={clsx("md:hidden border-t border-ag-ink", open ? "block" : "hidden")} role="dialog" aria-label="Mobile menu">
        <div className="container-x py-4 grid gap-3">
          {links.map(l => (
            <Link key={l.href} href={l.href} className="text-base text-ag-ivory/90 hover:text-ag-gold" onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
        </div>
      </div>
    </header>
  );
}
