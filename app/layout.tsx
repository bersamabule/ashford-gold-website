import "./globals.css";
import { baseMetadata } from "@/lib/seo";
import { Inter, Fraunces } from "next/font/google";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";

export const metadata = baseMetadata;

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <NavBar />
        <main id="main" className="min-h-dvh">{children}</main>
        <Footer />
        <CookieBanner />
        {process.env.PLAUSIBLE_DOMAIN ? (
          <script
            defer
            data-domain={process.env.PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
          />
        ) : null}
      </body>
    </html>
  );
}
