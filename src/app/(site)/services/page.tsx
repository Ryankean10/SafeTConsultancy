import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Services | Safe T Consultancy",
  description:
    "Four packages for yacht captains, managers and owners: refit project management, warranty opener, new build assurance and new build set-up.",
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader variant="marine" currentPath="/services" />

      <main id="main">

        <section className="page-hero dark">
          <div className="wrap">
            <span className="eyebrow">Services</span>
            <h1>Four packages, one technical lead.</h1>
            <p className="lede">Each package has a defined scope, agreed in writing before work starts. They can run alone or in sequence on the same vessel. A lithium-ion battery compliance review is also available on its own.</p>
          </div>
        </section>

        <div className="section">
          <div className="wrap">

            <section className="pkg" id="refit">
              <div className="pkg-title">
                <span className="eyebrow">Package</span>
                <h2>Refit project management</h2>
                <p>The technical lead for the whole refit, from specification to close-out.</p>
              </div>
              <div className="pkg-body">
                <div className="facet">
                  <span className="k">For</span>
                  <p>Owners, managers and captains planning a refit who need a technical project lead.</p>
                </div>
                <div className="facet">
                  <span className="k">Included</span>
                  <ul className="ticks">
                    <li>Specification and tender</li>
                    <li>Procurement and contractor management</li>
                    <li>Documentation</li>
                    <li>Budget control</li>
                    <li>Weekly reports</li>
                    <li>Close-out</li>
                  </ul>
                </div>
                <div className="facet">
                  <span className="k">Timing</span>
                  <p>Planning can begin 6 to 12 months before the yard period.</p>
                </div>
              </div>
            </section>

            <section className="pkg" id="warranty">
              <div className="pkg-title">
                <span className="eyebrow">Package</span>
                <h2>Warranty opener</h2>
                <p>Turn a scattered list of defects into a case the yard has to answer.</p>
              </div>
              <div className="pkg-body">
                <div className="facet">
                  <span className="k">For</span>
                  <p>Captains and managers on a recently delivered vessel, and owners&apos; representatives who need the position understood.</p>
                </div>
                <div className="facet">
                  <span className="k">Included</span>
                  <ul className="ticks">
                    <li>Assessment of the defects on board</li>
                    <li>A case built with the captain and crew, with evidence attached to each item</li>
                    <li>Items raised with, and pursued against, the yard</li>
                    <li>Monthly status report</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="pkg" id="assurance">
              <div className="pkg-title">
                <span className="eyebrow">Package</span>
                <h2>New build assurance</h2>
                <p>Find the defects while the yard is still obliged to fix them before acceptance.</p>
              </div>
              <div className="pkg-body">
                <div className="facet">
                  <span className="k">For</span>
                  <p>Owners, owners&apos; representatives and captains with a vessel under construction.</p>
                </div>
                <div className="facet">
                  <span className="k">Included</span>
                  <ul className="ticks">
                    <li>Oversight of the build against the contract specification</li>
                    <li>Defects identified before acceptance</li>
                    <li>A written sign-off position you can rely on at handover</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="pkg" id="setup">
              <div className="pkg-title">
                <span className="eyebrow">Package</span>
                <h2>New build set-up</h2>
                <p>A crew that takes over a working system, not a box of manuals.</p>
              </div>
              <div className="pkg-body">
                <div className="facet">
                  <span className="k">For</span>
                  <p>Captains and managers taking delivery of a new vessel.</p>
                </div>
                <div className="facet">
                  <span className="k">Included</span>
                  <ul className="ticks">
                    <li>Planned maintenance system</li>
                    <li>Compliance structure</li>
                    <li>Spares planning</li>
                    <li>Procedures</li>
                    <li>Handover</li>
                  </ul>
                </div>
              </div>
            </section>

          </div>
        </div>

        <section className="section tint" id="lithium-ion">
          <div className="wrap">
            <div className="pkg">
              <div className="pkg-title">
                <span className="eyebrow">Also available</span>
                <h2>Lithium&#8209;ion battery compliance review</h2>
                <p>An owner-side assessment of how lithium-ion batteries are stored, charged and managed on board, checked against flag and class requirements, with written findings you can act on in a yard period or hand to your insurer.</p>
              </div>
              <div className="pkg-body">
                <div className="facet">
                  <span className="k">MGN 681 Amendment 1</span>
                  <p>From 1 January 2027, lithium-ion battery storage and charging containers placed on board UK-registered yachts must be UK Type Approved under MCA MGN 681 (M) Amendment 1. That requirement covers batteries for small electric craft: e-tenders, e-foils and jetboards, Seabobs, electric PWCs, drones and spares.</p>
                  <p>It does not cover the yacht&apos;s propulsion or house battery system; we review that separately against flag and class requirements. Containers already on board before that date can remain in use, with replacement recommended as soon as possible.</p>
                </div>
                <div className="facet">
                  <span className="k">The review covers</span>
                  <ul className="ticks">
                    <li>Every lithium-ion battery on board (craft, toys, drones and spares) and where each one is stored and charged</li>
                    <li>Storage and charging arrangements against MGN 681 Amendment 1</li>
                    <li>Ventilation, isolation, fire detection and suppression</li>
                    <li>Onboard procedures, risk assessments and crew training records</li>
                    <li>If a refit is planned, the specification and integration of certified equipment (power, ventilation, alarms and suppression) rather than an interim fix</li>
                  </ul>
                </div>
                <div className="facet">
                  <span className="k">Terms</span>
                  <p>Scoped per boat, for a fixed fee agreed in writing before work starts. Flag, class and insurer requirements are confirmed for your boat as part of the review.</p>
                </div>
              </div>
            </div>
            <div className="li-ion-photos">
              <Image src="/images/tender-garage.jpg" width={1500} height={1001} alt="Yacht tender garage with personal watercraft, a tender and an electric scooter stowed together." loading="lazy" />
              <Image src="/images/seabob-beach.jpg" width={1120} height={1400} alt="Two electric underwater scooters on the water's edge." loading="lazy" />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap cols-2">
            <div className="aside-block">
              <span className="eyebrow">Also available</span>
              <h3>Owner survey and snagging</h3>
              <p>An engineer&apos;s survey and snagging list for an owner, owner&apos;s representative, captain or manager.</p>
            </div>
          </div>
        </section>

        <section className="cta-band dark">
          <div className="wrap cta">
            <span className="eyebrow">Start here</span>
            <h2>Not sure which package fits?</h2>
            <p className="lede">Send a short brief and we will say which one we would start with.</p>
            <Link className="btn" href="/contact">Send a short brief</Link>
          </div>
        </section>

      </main>

      <SiteFooter variant="marine" />
    </>
  );
}
