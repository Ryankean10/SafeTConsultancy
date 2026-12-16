import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Safe T Consultancy | Marine and Energy",
  description:
    "Safe T Consultancy: technical project management for yachts, and AI business management solutions for energy.",
};

export default function GatePage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader variant="gate" />

      <main id="main" className="gate-main">
        <section className="gate" aria-label="Choose a sector">
          <Link className="gate-panel gate-marine" href="/marine">
            <div className="gate-copy">
              <span className="eyebrow">Marine</span>
              <h1>Technical project management for yachts.</h1>
              <p>Refit, new build assurance and warranty, from planning to delivery.</p>
              <span className="btn">Enter Marine</span>
            </div>
          </Link>
          <Link className="gate-panel gate-energy" href="/energy">
            <div className="gate-copy">
              <span className="eyebrow">Energy</span>
              <h1>A bespoke AI management platform for energy businesses.</h1>
              <p>Proven modules switched on as you need them, or built around the way you work.</p>
              <span className="btn">Enter Energy</span>
            </div>
          </Link>
        </section>
      </main>

      <SiteFooter variant="gate" />
    </>
  );
}
