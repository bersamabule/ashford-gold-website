import type { Metadata } from "next";

export const baseMetadata: Metadata = {
  metadataBase: new URL(process.env.AG_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Ashford Gold — English Communication & Cognitive Performance",
    template: "%s — Ashford Gold"
  },
  description: "Invitation-only English performance and decision-grade proof for families who insist on outcomes.",
  openGraph: {
    type: "website",
    title: "Ashford Gold",
    description: "Invitation-only English performance and decision-grade proof.",
    images: [{ url: "/og/home-og.png", width: 1200, height: 630 }]
  },
  robots: { index: true, follow: true }
};
