import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Work | Safe T Consultancy",
  description:
    "Seagoing record, refit experience, first engagement and the documents you receive from Safe T Consultancy.",
};

export default function WorkPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader variant="marine" currentPath="/work" />

      <main id="main">

        <section className="page-hero dark">
          <div className="wrap">
            <span className="eyebrow">Work</span>
            <h1>Where the experience comes from.</h1>
            <p className="lede">The seagoing record behind the practice, the breadth of refit work, the first engagement under Safe T Consultancy, and the documents you receive.</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">At sea</span>
              <h2>MCA Chief Engineer (Unlimited).</h2>
            </div>
            <p className="lede-dark" style={{marginBottom:0}}>A breadth of experience across the military, commercial and yachting sectors.</p>
            <div className="table-scroll">
              <table className="plain">
                <caption>Yacht engineering roles, vessels and periods</caption>
                <thead>
                  <tr><th scope="col">Period</th><th scope="col">Role</th><th scope="col">Vessel</th></tr>
                </thead>
                <tbody>
                  <tr><td className="period">Oct 2023 to Sep 2025</td><td className="role">Chief Engineer (Unlimited)</td><td>Explorer yacht</td></tr>
                  <tr><td className="period">Sep 2021 to Oct 2023</td><td className="role">Chief Engineer (Unlimited)</td><td>Yacht</td></tr>
                  <tr><td className="period">Jan 2020 to Oct 2021</td><td className="role">Third Engineer</td><td>Yachts</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section tint" id="refit-experience">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Refit experience</span>
              <h2>The breadth of a complex refit, managed end to end.</h2>
            </div>
            <p className="lede-dark">These photographs come from refit and new build work we have been involved in. Vessels, yards and people are not named. On each theme the job is the same: plan it, put the right people on it, and keep a written record.</p>

            <article className="exp">
              <div className="exp-text">
                <span className="exp-n">01</span>
                <h3>Strip-out and structural change</h3>
                <p>Old equipment comes out and the structure changes before anything new goes in. We manage this as a sequence: survey, a removal plan agreed with the yard, then controlled strip-out with structural scope tied to class where it applies.</p>
                <div className="aside-block">
                  <span className="k">What we manage</span>
                  <ul className="ticks">
                    <li>Removal plans and sequencing with the yard</li>
                    <li>Structural change scope, drawings and approvals</li>
                    <li>Lifting plans and access routes</li>
                    <li>A record of what was removed and what stays in service</li>
                  </ul>
                </div>
              </div>
              <div className="gallery">
                <figure className="wide">
                  <Image src="/images/propulsion-flange-structure.jpg" width={1400} height={1050} alt="Flange and structural cut-out in a machinery space." loading="lazy" />
                  <figcaption>Flange and structural cut-out in a machinery space.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/structure-t-bar.jpg" width={1050} height={1400} alt="Structural framing with a T-bar section exposed." loading="lazy" />
                  <figcaption>Structural framing with a T-bar section exposed.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/machinery-removal-pit.jpg" width={1050} height={1400} alt="Foil-wrapped units in a structural pit." loading="lazy" />
                  <figcaption>Foil-wrapped units in a structural pit.</figcaption>
                </figure>
              </div>
            </article>

            <article className="exp alt">
              <div className="exp-text">
                <span className="exp-n">02</span>
                <h3>New propulsion, drive-line and heavy lifts</h3>
                <p>New machinery has to arrive, be lifted in, aligned and commissioned without breaking the programme. Our part is to make sure the plan, the people and the paperwork are in place before the crane arrives.</p>
                <div className="aside-block">
                  <span className="k">What we manage</span>
                  <ul className="ticks">
                    <li>Lift and route planning with the yard and lifting contractors</li>
                    <li>Installation oversight against the maker&apos;s instructions</li>
                    <li>Alignment, testing and commissioning witnessed for the owner</li>
                    <li>Open items tracked to closure</li>
                  </ul>
                </div>
              </div>
              <div className="gallery">
                <figure className="wide">
                  <Image src="/images/heavy-lift-truck-crane.jpg" width={1400} height={1050} alt="Truck crane alongside a yacht with the aft garage open." loading="lazy" />
                  <figcaption>Truck crane alongside a yacht with the aft garage open.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/engine-lift-crane.jpg" width={1050} height={1400} alt="Engine on an overhead crane." loading="lazy" />
                  <figcaption>Engine on an overhead crane.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/gear-wheel-hoists.jpg" width={1050} height={1400} alt="Gear wheel lifted on chain hoists." loading="lazy" />
                  <figcaption>Gear wheel lifted on chain hoists.</figcaption>
                </figure>
              </div>
            </article>

            <article className="exp">
              <div className="exp-text">
                <span className="exp-n">03</span>
                <h3>Underwater gear, shafts and propellers, with class and flag</h3>
                <p>Hull fittings, shafts and propellers are inspected out of the water, with class and flag in attendance, and the findings are written down while they are fresh.</p>
                <div className="aside-block">
                  <span className="k">What we manage</span>
                  <ul className="ticks">
                    <li>Inspection scope agreed before docking</li>
                    <li>Attending surveys with class and flag</li>
                    <li>Defect lists with photographic evidence</li>
                    <li>Repair scope tracked to a closed record</li>
                  </ul>
                </div>
              </div>
              <div className="gallery">
                <figure>
                  <Image src="/images/hull-inspection.jpg" width={1050} height={1400} alt="Hull inspection by torch light." loading="lazy" />
                  <figcaption>Hull inspection by torch light.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/hull-fitting-test.jpg" width={871} height={1400} alt="Hull fitting inspection with a clipboard record." loading="lazy" />
                  <figcaption>Hull fitting inspection with a clipboard record.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/propeller-dry-dock.jpg" width={1050} height={1400} alt="Propeller seen from below in dry dock." loading="lazy" />
                  <figcaption>Propeller seen from below in dry dock.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/shaft-dial-gauges.jpg" width={1050} height={1400} alt="Dial gauges set up on a shaft." loading="lazy" />
                  <figcaption>Dial gauges set up on a shaft.</figcaption>
                </figure>
              </div>
            </article>

            <article className="exp alt">
              <div className="exp-text">
                <span className="exp-n">04</span>
                <h3>Electrical, control and monitoring systems</h3>
                <p>Power distribution, PLC control and monitoring are checked against the design before and after they are energised, so that the owner receives systems that have been tested, not just installed.</p>
                <div className="aside-block">
                  <span className="k">What we manage</span>
                  <ul className="ticks">
                    <li>Installation and termination checks</li>
                    <li>Functional testing of control and monitoring</li>
                    <li>Alarm and trip verification</li>
                    <li>Handover documentation the crew can use</li>
                  </ul>
                </div>
              </div>
              <div className="gallery">
                <figure className="sq">
                  <Image src="/images/switchgear-busbars.jpg" width={1050} height={1400} alt="Switchgear busbars." loading="lazy" style={{objectPosition:"50% 40%"}} />
                  <figcaption>Switchgear busbars.</figcaption>
                </figure>
                <figure className="sq">
                  <Image src="/images/plc-controls.jpg" width={1400} height={1050} alt="PLC and expansion modules, powered and running." loading="lazy" />
                  <figcaption>PLC and expansion modules, powered and running.</figcaption>
                </figure>
                <figure className="sq">
                  <Image src="/images/relay-panel.jpg" width={1400} height={1050} alt="Control relays in a panel labelled for hydraulic power unit control." loading="lazy" />
                  <figcaption>Control relays in a panel labelled for hydraulic power unit control.</figcaption>
                </figure>
                <figure className="sq">
                  <Image src="/images/hmi-monitoring.jpg" width={1400} height={1050} alt="Chiller control screen showing circuit 1 status." loading="lazy" />
                  <figcaption>Chiller control screen showing circuit 1 status.</figcaption>
                </figure>
              </div>
            </article>

            <article className="exp">
              <div className="exp-text">
                <span className="exp-n">05</span>
                <h3>Tank inspection, coating analysis and repair</h3>
                <p>Tanks are opened and inspected, and the coating condition is recorded before a repair scope is set. The aim is a specification that a yard can price, and an inspection record that class and the owner can rely on.</p>
                <div className="aside-block">
                  <span className="k">What we manage</span>
                  <ul className="ticks">
                    <li>Safe entry planning and permits</li>
                    <li>Coating condition survey and analysis</li>
                    <li>Repair specification with inspection hold points</li>
                    <li>Close-out records</li>
                  </ul>
                </div>
              </div>
              <div className="gallery">
                <figure className="sq">
                  <Image src="/images/tank-coating-mark.jpg" width={1400} height={1050} alt="Tank coating with a chalk mark on an area of interest." loading="lazy" />
                  <figcaption>Tank coating with a chalk mark on an area of interest.</figcaption>
                </figure>
                <figure className="sq">
                  <Image src="/images/tank-interior-residue.jpg" width={1050} height={1400} alt="Tank interior with pipework and a dark surface deposit." loading="lazy" />
                  <figcaption>Tank interior with pipework and a dark surface deposit.</figcaption>
                </figure>
              </div>
            </article>

            <article className="exp alt">
              <div className="exp-text">
                <span className="exp-n">06</span>
                <h3>Fluid systems, intervention cleaning and fuel quality</h3>
                <p>Fuel, lube and cooling systems are analysed rather than assumed. New fuel standards and biofuel blends, including FAME, bring their own risks to filters, strainers, purifiers and heat exchangers, so condition is monitored and cleaning is planned, not reactive.</p>
                <div className="aside-block">
                  <span className="k">What we manage</span>
                  <ul className="ticks">
                    <li>Fluid system analysis and sampling</li>
                    <li>Intervention cleaning scope and monitoring</li>
                    <li>Fuel quality and biofuel risk review</li>
                    <li>Condition monitoring set up for the crew</li>
                  </ul>
                </div>
              </div>
              <div className="gallery">
                <figure className="wide">
                  <Image src="/images/heat-exchanger-tube-plate.jpg" width={1400} height={1050} alt="Heat exchanger tube plate with tube ends and studs." loading="lazy" />
                  <figcaption>Heat exchanger tube plate with tube ends and studs.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/separator-installed.jpg" width={1050} height={1400} alt="Separator installed on its plinth." loading="lazy" />
                  <figcaption>Separator installed on its plinth.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/cylinder-bores.jpg" width={1050} height={1400} alt="Engine with a cylinder head removed." loading="lazy" />
                  <figcaption>Engine with a cylinder head removed.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/fuel-strainer-sludge.jpg" width={1050} height={1400} alt="Fuel strainer element coated in black deposit." loading="lazy" />
                  <figcaption>Fuel strainer element coated in black deposit.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/pump-shaft-bent.jpg" width={1050} height={1400} alt="Bent pump shaft laid out beside its casing." loading="lazy" />
                  <figcaption>Bent pump shaft laid out beside its casing.</figcaption>
                </figure>
              </div>
            </article>

            <article className="exp">
              <div className="exp-text">
                <span className="exp-n">07</span>
                <h3>Safety, audits, training and procedures</h3>
                <p>Safe working is built into the project rather than added at the end: audits, risk assessments and hazard identification are done up front, and procedures are written, then implemented with the crew.</p>
                <div className="aside-block">
                  <span className="k">What we manage</span>
                  <ul className="ticks">
                    <li>Safety audits of yard and onboard work</li>
                    <li>Risk assessments and hazard identification</li>
                    <li>SOPs written and implemented with the crew</li>
                    <li>Training for new equipment and operations</li>
                  </ul>
                </div>
              </div>
              <div className="gallery">
                <figure>
                  <Image src="/images/lifting-gear-deck.jpg" width={787} height={1400} alt="Gear wheel on a transport frame, with harnesses on deck." loading="lazy" />
                  <figcaption>Gear wheel on a transport frame, with harnesses on deck.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/engine-lift-hatch.jpg" width={1050} height={1400} alt="Engine lifted, seen from below." loading="lazy" />
                  <figcaption>Engine lifted, seen from below.</figcaption>
                </figure>
              </div>
            </article>

            <article className="exp alt">
              <div className="exp-text">
                <span className="exp-n">08</span>
                <h3>Aviation, tenders and onboard operations</h3>
                <p>Helicopter and tender operations bring their own equipment, procedures and risks. We look at how the equipment, the crew and the operators fit together, and make sure that the procedures describe what really happens on deck.</p>
                <div className="aside-block">
                  <span className="k">What we manage</span>
                  <ul className="ticks">
                    <li>Operating procedures for aviation and tender work</li>
                    <li>Equipment condition and maintenance planning</li>
                    <li>Risk assessment of launch, recovery and flight operations</li>
                    <li>The interface between crew, operators and the yard</li>
                  </ul>
                </div>
              </div>
              <div className="gallery">
                <figure className="wide">
                  <Image src="/images/tender-wake.jpg" width={1400} height={1050} alt="Tender under way among yachts at anchor." loading="lazy" />
                  <figcaption>Tender under way among yachts at anchor.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/helicopter-foredeck.jpg" width={1050} height={1400} alt="Helicopter on a yacht&apos;s foredeck pad, deck crew in view." loading="lazy" />
                  <figcaption>Helicopter on a yacht&apos;s foredeck pad, deck crew in view.</figcaption>
                </figure>
                <figure>
                  <Image src="/images/tender-engine-bay.jpg" width={1050} height={1400} alt="Tender engine bay with a crane arm overhead." loading="lazy" />
                  <figcaption>Tender engine bay with a crane arm overhead.</figcaption>
                </figure>
              </div>
            </article>

          </div>
        </section>

        <section className="band dark">
          <div className="wrap band-grid">
            <div className="stack">
              <span className="eyebrow">First engagement</span>
              <h2>New build, Italy.</h2>
            </div>
            <div className="stack">
              <p>Technical support on a new build in Italy, from early 2026 to handover in June. This was the first engagement under Safe T Consultancy.</p>
              <p>The vessel and parties are not named here. We are happy to talk through the work on a scoping call.</p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">What you receive</span>
              <h2>Paper you can hand to a yard or a lawyer.</h2>
            </div>
            <div className="cols-2">
              <div className="point">
                <h3>Refit project management</h3>
                <ul className="ticks">
                  <li>Specification, tender and procurement records</li>
                  <li>Weekly reports and a close-out file</li>
                </ul>
              </div>
              <div className="point">
                <h3>Warranty opener</h3>
                <ul className="ticks">
                  <li>A warranty register with evidence attached to every item</li>
                  <li>A monthly status report</li>
                </ul>
              </div>
              <div className="point">
                <h3>New build assurance</h3>
                <ul className="ticks">
                  <li>A list of defects found before acceptance</li>
                  <li>A written sign-off position</li>
                </ul>
              </div>
              <div className="point">
                <h3>New build set-up</h3>
                <ul className="ticks">
                  <li>A working maintenance system and compliance structure</li>
                  <li>Spares planning, procedures and a handover record</li>
                </ul>
              </div>
            </div>
            <p className="closer">The register on the <Link className="link" href="/marine">Marine home page</Link> shows the layout of the first of these.</p>
          </div>
        </section>

        <section className="cta-band dark">
          <div className="wrap cta">
            <span className="eyebrow">Start here</span>
            <h2>Want to talk through a vessel?</h2>
            <p className="lede">Send a short brief and we will take it from there.</p>
            <Link className="btn" href="/contact">Send a short brief</Link>
          </div>
        </section>

      </main>

      <SiteFooter variant="marine" />
    </>
  );
}
