import Image from "next/image";
import Link from "next/link";

export default function Hero({
  title, dek, ctaPrimary, ctaSecondary
}: {
  title: string;
  dek: string;
  ctaPrimary: { href: string; label: string };
  ctaSecondary: { href: string; label: string };
}) {
  return (
    <section className="relative">
      <div className="container-x py-16 md:py-24">
        <h1 className="h1">{title}</h1>
        <p className="dek mt-4 max-w-2xl">{dek}</p>
        <div className="mt-8 flex gap-3">
          <Link href={ctaPrimary.href} className="btn btn-gold">{ctaPrimary.label}</Link>
          <Link href={ctaSecondary.href} className="btn btn-outline">{ctaSecondary.label}</Link>
        </div>
      </div>
      {/* Optional hero media area reserved for color coordination helper */}
      <div className="h-1 bg-ag-gold/30" aria-hidden />
    </section>
  );
}
