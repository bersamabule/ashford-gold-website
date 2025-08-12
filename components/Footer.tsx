import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="container-x py-10 text-sm text-ag-slate grid md:grid-cols-2 gap-6">
        <div>
          <div className="text-ag-ivory">© {new Date().getFullYear()} Ashford Gold</div>
          <p className="max-w-prose mt-2">English communication & cognitive performance consultancy. Invitation-only.</p>
        </div>
        <nav className="grid grid-cols-2 gap-2 md:justify-self-end">
          <Link href="/privacy" className="hover:text-ag-gold">Privacy</Link>
          <Link href="/legal" className="hover:text-ag-gold">Legal</Link>
          <Link href="/terms" className="hover:text-ag-gold">Terms</Link>
          <Link href="/press" className="hover:text-ag-gold">Press</Link>
          <Link href="/careers" className="hover:text-ag-gold">Careers</Link>
        </nav>
      </div>
    </footer>
  );
}
