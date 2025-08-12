import Hero from "@/components/Hero";
import ProofBar from "@/components/ProofBar";
import Pillars from "@/components/Pillars";
import CTA from "@/components/CTA";

export default function HomePage() {
  return (
    <div>
      <Hero
        title="In a fractured world, build what cannot be broken."
        dek="Invitation-only English performance and proof for families who insist on outcomes."
        ctaPrimary={{ href: "/invitation", label: "Request Invite" }}
        ctaSecondary={{ href: "/proof", label: "See GateFile" }}
      />
      <section className="container-x mt-16 md:mt-24">
        <ProofBar />
      </section>
      <section className="container-x mt-16 md:mt-24">
        <Pillars />
      </section>
      <section className="container-x mt-16 md:mt-24">
        <div className="card p-8 md:p-10">
          <h2 className="h2">Decision-grade proof</h2>
          <p className="dek mt-3">See how GateFile captures live performance under scrutiny—timestamped, proctored, and verifiable.</p>
          <div className="mt-6">
            <a className="btn btn-outline" href="/proof">See GateFile</a>
          </div>
        </div>
      </section>
      <section className="container-x my-20">
        <CTA href="/diagnostics" label="Request a Private Diagnostic" />
      </section>
    </div>
  );
}
