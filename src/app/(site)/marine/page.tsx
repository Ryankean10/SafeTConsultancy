import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Marine | Safe T Consultancy",
  description:
    "Technical project management for yachts of any size. Warranty management, new build assurance and set-up, and refit project management.",
};

export default function MarinePage() {
  return (
    <>
      <SiteHeader variant="marine" currentPath="/marine" />

      <main id="main">

        <section className="hero dark">
          <div className="wrap hero-copy">
            <span className="eyebrow">Technical project management for yachts</span>
            <h1>You run the boat. We run the project.</h1>
            <p className="lede">Technical project management for yachts of any size: refit, new build assurance and warranty. Support for captains, managers and owners, from planning to delivery and through the warranty period.</p>
            <div className="actions">
              <Link className="btn" href="/contact">Send a short brief</Link>
              <Link className="btn btn-ghost" href="/services">See the packages</Link>
            </div>
            <p className="hero-note">Mediterranean and US yards. Vessels of any size.</p>
          </div>
          <svg className="hero-art" viewBox="0 0 1200 236" role="img" aria-label="Line drawing of a motor yacht in profile">
            <g>
              <path className="sea" d="M0,186 H1200" strokeDasharray="90 16"/>
              <path className="sea" d="M0,196 H1200" strokeDasharray="50 26"/>
              <path className="sea" d="M0,207 H1200" strokeDasharray="22 40"/>
            </g>
            <path className="mask" d="M60,132 L1150,72 L1085,172 L98,172 Q62,170 60,142 Z"/>
            <path className="line" d="M64,148 L1112,96"/>
            <path className="mask" d="M230,122 L230,92 L860,60 L906,86 Z"/>
            <path className="mask" d="M330,87 L330,62 L740,41 L795,63 Z"/>
            <path className="mask" d="M470,55 L470,38 L680,28 L715,42 Z"/>
            <path className="line" d="M590,32 V6 M570,12 H612 M580,20 H600"/>
            <path className="glass" d="M255,107 L850,76"/>
            <path className="glass" d="M352,75 L722,55"/>
            <path className="glass" d="M492,47 L668,37"/>
            <path className="dim" d="M0,172 H1200"/>
            <path className="dim" d="M60,218 H1150 M60,212 V224 M1150,212 V224"/>
          </svg>
        </section>

        <section className="strip" aria-label="Credentials">
          <div className="wrap">
            <div className="strip-grid">
              <div>Chief Engineer (Unlimited)</div>
              <div>IEng &middot; CMgr</div>
              <div>MSc Engineering Management</div>
              <div>Four years as yacht Chief Engineer</div>
              <div>MGN 681 trainer</div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Who we work with</span>
              <h2>Support for the captain, the manager and the owner.</h2>
            </div>
            <div className="cols-3">
              <div className="aud">
                <h3>Captains</h3>
                <p>You have a vessel to run and a list of items the yard has not closed. We build the case and chase it, so you can keep running the boat.</p>
                <Link className="link" href="/contact">Send a brief</Link>
              </div>
              <div className="aud">
                <h3>Independent managers</h3>
                <p>Small management companies without a free engineer. We act as your technical lead on a build, a warranty or a refit.</p>
                <Link className="link" href="/services">See the packages</Link>
              </div>
              <div className="aud">
                <h3>Owners and their representatives</h3>
                <p>Owners, family offices and advisers who need an engineer&apos;s view they can rely on, in writing, from someone who knows how the boat is really run.</p>
                <Link className="link" href="/work">What you receive</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section tint">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">The gap</span>
              <h2>Yards work to a delivery date. Warranty runs long after it.</h2>
            </div>
            <div className="cols-3">
              <div className="point">
                <h3>Items move into warranty</h3>
                <p>Anything not closed at handover becomes a warranty item. The pressure to deliver on time decides how long that list is.</p>
              </div>
              <div className="point">
                <h3>Evidence is scattered</h3>
                <p>Defects arrive by email, message and phone call, from whoever noticed. Nobody holds one list with the evidence attached.</p>
              </div>
              <div className="point">
                <h3>Nobody has the time</h3>
                <p>A captain has a vessel to run. A small management company may not have an engineer free to chase a yard. A claim assembled late is easier for a yard to dispute.</p>
              </div>
            </div>
            <p className="closer">We build and run that case for you: one register, evidence attached to every item, raised with the yard on a monthly rhythm.</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Four packages</span>
              <h2>Four packages, each with a defined scope.</h2>
            </div>
            <div className="cols-2">
              <div className="point">
                <h3>Refit project management</h3>
                <p>Specification, tender, procurement, contractors, documents, budget and close-out. Planning can start 6 to 12 months out.</p>
                <Link className="link" href="/services#refit">Scope and terms</Link>
              </div>
              <div className="point">
                <h3>Warranty opener</h3>
                <p>Assess the defects, build the case with the captain and crew, and pursue the yard. Monthly status.</p>
                <Link className="link" href="/services#warranty">Scope and terms</Link>
              </div>
              <div className="point">
                <h3>New build assurance</h3>
                <p>Oversight of the build against the specification. Defects found before acceptance, and a written sign-off position you can rely on.</p>
                <Link className="link" href="/services#assurance">Scope and terms</Link>
              </div>
              <div className="point">
                <h3>New build set-up</h3>
                <p>Maintenance system, compliance structure, spares, procedures and handover, in place before the crew take the vessel over.</p>
                <Link className="link" href="/services#setup">Scope and terms</Link>
              </div>
            </div>
            <div className="aside-block li-ion-note">
              <div className="li-ion-note-text">
                <span className="eyebrow">Also available</span>
                <p><strong>Lithium-ion battery compliance review.</strong> Owner-side assessment of battery storage and charging against flag and class requirements, including MCA MGN 681 Amendment 1 ahead of the 1 January 2027 UK Type Approval deadline for small electric craft batteries. Scoped per boat, fixed fee agreed in writing.</p>
                <Link className="link" href="/services#lithium-ion">Scope and terms</Link>
              </div>
              <Image src="/images/tender-garage.jpg" width={1500} height={1001} alt="Yacht tender garage with personal watercraft and an electric scooter stowed together." loading="lazy" />
            </div>
          </div>
        </section>

        <section className="section tint">
          <div className="wrap reg-wrap">
            <div className="copy">
              <span className="eyebrow">What you receive</span>
              <h2>One register. Evidence on every item.</h2>
              <p>Every defect gets a reference, its evidence and a status the yard cannot argue with. This is the layout of the register at the centre of a warranty engagement.</p>
              <Link className="link" href="/work">All documents by package</Link>
            </div>

            <div className="sheet" role="group" aria-label="Example warranty register">
              <div className="sheet-head">
                <span className="t">Warranty register</span>
                <span className="stamp">Example layout, not a client record</span>
              </div>
              <div className="table-scroll">
                <table className="reg">
                  <caption>Example warranty register for an imaginary yacht, five months after delivery</caption>
                  <thead>
                    <tr>
                      <th scope="col">Ref</th>
                      <th scope="col">Item</th>
                      <th scope="col" className="col-ev">Evidence</th>
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="is-closed">
                      <td className="ref">W-009</td>
                      <td className="item">Galley extract fan vibration</td>
                      <td className="ev col-ev">Yard repair witnessed, test run logged</td>
                      <td><span className="chip s-closed">Closed</span></td>
                    </tr>
                    <tr>
                      <td className="ref">W-014</td>
                      <td className="item">Stabiliser gland weeping</td>
                      <td className="ev col-ev">6 photos, 3 logbook entries</td>
                      <td><span className="chip s-raised">Raised with yard</span></td>
                    </tr>
                    <tr>
                      <td className="ref">W-015</td>
                      <td className="item">Aft cabin condensate overflow</td>
                      <td className="ev col-ev">Crew report, engineer&apos;s note</td>
                      <td><span className="chip s-evidence">Evidence built</span></td>
                    </tr>
                    <tr>
                      <td className="ref">W-016</td>
                      <td className="item">Tender garage door seal</td>
                      <td className="ev col-ev">No evidence yet</td>
                      <td><span className="chip s-open">Open</span></td>
                    </tr>
                    <tr>
                      <td className="ref">W-017</td>
                      <td className="item">Bridge console display flicker</td>
                      <td className="ev col-ev">Video, 2 dates</td>
                      <td><span className="chip s-raised">Raised with yard</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="sheet-sum">5 items: 1 open, 1 evidence built, 2 raised with yard, 1 closed.</div>
              <div className="titleblock">
                <div><span className="k">Document</span><strong>Warranty register</strong></div>
                <div><span className="k">Vessel</span><strong>Example yacht</strong></div>
                <div><span className="k">Position</span><strong>Month 5 after delivery</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="refit-teaser">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Refit experience</span>
              <h2>Complex refit work, managed end to end.</h2>
            </div>
            <div className="mosaic">
              <figure>
                <Image src="/images/helicopter-bow.jpg" width={1050} height={1400} alt="Yacht at anchor with helicopter on the foredeck." loading="lazy" />
                <figcaption>Yacht at anchor with helicopter on the foredeck.</figcaption>
              </figure>
              <figure>
                <Image src="/images/engine-lift-crane.jpg" width={1050} height={1400} alt="Engine on an overhead crane." loading="lazy" />
                <figcaption>Engine on an overhead crane.</figcaption>
              </figure>
              <figure>
                <Image src="/images/hull-inspection.jpg" width={1050} height={1400} alt="Hull inspection by torch light." loading="lazy" />
                <figcaption>Hull inspection by torch light.</figcaption>
              </figure>
              <figure>
                <Image src="/images/tank-coating-mark.jpg" width={1400} height={1050} alt="Tank coating with a chalk mark on an area of interest." loading="lazy" />
                <figcaption>Tank coating with a chalk mark on an area of interest.</figcaption>
              </figure>
            </div>
            <p className="closer">Strip-out, new machinery, class and flag inspections, tanks, fluid systems, safety and operations. <Link className="link" href="/work#refit-experience">See the range on the Work page</Link>.</p>
          </div>
        </section>

        <section className="band dark">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">How an engagement runs</span>
              <h2>From a few lines to a written scope.</h2>
            </div>
            <div className="cols-4">
              <div className="step"><span className="n">Step 1</span><h3>Brief</h3><p>You send a few lines on the vessel and what is wrong or planned.</p></div>
              <div className="step"><span className="n">Step 2</span><h3>Scoping call</h3><p>We agree what is in scope and how the work divides into stages.</p></div>
              <div className="step"><span className="n">Step 3</span><h3>Written scope</h3><p>You get a written scope for each stage before any work starts.</p></div>
              <div className="step"><span className="n">Step 4</span><h3>Reporting</h3><p>Weekly reports on a refit, monthly status on a warranty, and a complete record at close-out.</p></div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Why Safe T</span>
              <h2>Led by an engineer who has run the boat.</h2>
            </div>
            <div className="cols-3">
              <div className="point">
                <h3>Owner focus from operations</h3>
                <p>Years running yachts day to day mean we know what an owner needs from a refit or a build: a boat that works, on time, with no surprises after handover.</p>
              </div>
              <div className="point">
                <h3>Chief Engineer led</h3>
                <p>Our lead engineer has run the engineering department on an explorer yacht and a second yacht, after serving as Third Engineer. Vessels of any size are considered.</p>
                <Link className="link" href="/about">About us</Link>
              </div>
              <div className="point">
                <h3>Written scope</h3>
                <p>Each stage is scoped in writing and agreed before work starts, so everyone knows what is being delivered.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-band dark cta-photo">
          <div className="wrap cta">
            <span className="eyebrow">Start here</span>
            <h2>Tell us about the vessel.</h2>
            <p className="lede">A few lines is enough: length, yard, where it is in its life, and what is wrong or planned.</p>
            <div className="actions">
              <Link className="btn" href="/contact">Send a short brief</Link>
              <Link className="btn btn-ghost" href="/services">See the packages</Link>
            </div>
          </div>
        </section>

      </main>

      <SiteFooter
        variant="marine"
        fine="© 2026 Safe T Consultancy Ltd. The register shown is an illustrative layout, not a client record."
      />
    </>
  );
}
