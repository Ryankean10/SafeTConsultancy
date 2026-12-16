import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "About | Safe T Consultancy",
  description:
    "Led by a Chief Engineer (Unlimited), IEng, CMgr. Background, qualifications and how Safe T Consultancy works.",
};

export default function AboutPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader variant="marine" currentPath="/about" />

      <main id="main">

        <section className="page-hero dark">
          <div className="wrap">
            <span className="eyebrow">About</span>
            <h1>Led by an engineer who has run the boat.</h1>
            <p className="lede">Safe T Consultancy is led by a Chief Engineer and based in Glasgow. We provide technical project management for yachts of any size.</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap cols-2">
            <div className="section-head">
              <span className="eyebrow">Background</span>
              <h2>Engine room first, then the project.</h2>
            </div>
            <div className="prose">
              <p>Safe T Consultancy is led by engineers with a breadth of experience across the military, commercial and yachting sectors. We take on vessels of any size.</p>
              <p>Naval auxiliary service taught us that documented process and evidence are the working method, not an extra. Years running yachts day to day taught us what a crew can actually take on during a project.</p>
              <p>Our team also brings exposure to renewable energy systems, battery storage and the management of grid-scale infrastructure, which shapes how we approach power and lithium-ion systems on board.</p>
            </div>
          </div>
        </section>

        <section className="band dark">
          <div className="wrap band-grid">
            <div className="stack">
              <span className="eyebrow">Qualifications</span>
              <h2>Engineering and management, on paper.</h2>
            </div>
            <dl className="facts">
              <div><dt>Certificate</dt><dd>Chief Engineer (Unlimited)</dd></div>
              <div><dt>Professional</dt><dd>IEng, CMgr</dd></div>
              <div><dt>Master&apos;s</dt><dd>MSc Engineering Management, University of Leeds</dd></div>
              <div><dt>Bachelor&apos;s</dt><dd>BEng, Open University</dd></div>
              <div><dt>Foundation</dt><dd>FdEng, Fleetwood</dd></div>
              <div><dt>Training</dt><dd>MGN 681 trainer</dd></div>
            </dl>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">How we work</span>
              <h2>Three commitments.</h2>
            </div>
            <div className="cols-3">
              <div className="point">
                <h3>Owner focus from operations</h3>
                <p>Years running yachts day to day mean we know what an owner needs from a refit or a build: a boat that works, on time, with no surprises after handover.</p>
              </div>
              <div className="point">
                <h3>Written scope</h3>
                <p>Each stage is scoped in writing and agreed before work starts, so everyone knows what is being delivered.</p>
              </div>
              <div className="point">
                <h3>Personal and tailored service</h3>
                <p>The service an owner would expect, given to whoever brings us in: captain, manager or owner&apos;s representative. Each engagement is shaped around the vessel and the individual.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-band dark">
          <div className="wrap cta">
            <span className="eyebrow">Start here</span>
            <h2>Tell us about the vessel.</h2>
            <p className="lede">A few lines is enough to start.</p>
            <div className="actions">
              <Link className="btn" href="/contact">Send a short brief</Link>
              <Link className="btn btn-ghost" href="/work">See the track record</Link>
            </div>
          </div>
        </section>

      </main>

      <SiteFooter variant="marine" />
    </>
  );
}
