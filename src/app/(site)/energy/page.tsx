import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BriefAssistant from "@/components/BriefAssistant";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Energy | Safe T Consultancy",
  description:
    "A bespoke AI management platform for small energy businesses: proven modules switched on or off as you need them, or built from scratch around the way you work.",
};

export default function EnergyPage() {
  return (
    <>
      <SiteHeader variant="energy" />

      <main id="main">

        <section className="page-hero dark energy-hero">
          <div className="wrap">
            <span className="eyebrow">Energy</span>
            <h1>A management platform built around your business.</h1>
            <p className="lede">A bespoke AI solution for small energy businesses. Switch on the modules you need, switch off the ones you do not, or have new ones built around the way your team already works.</p>
            <div className="actions">
              <Link className="btn" href="/platform-demo">Try the demo</Link>
              <Link className="btn btn-ghost" href="#contact">Get in touch</Link>
            </div>
          </div>
        </section>

        <section className="section" id="bespoke">
          <div className="wrap split">
            <div className="split-img">
              <Image src="/images/hv-cable-terminations.jpg" alt="" width={787} height={1400} loading="lazy" />
            </div>
            <div className="split-text">
              <span className="eyebrow">Bespoke, not off the shelf</span>
              <h2>Your processes, your data, your system.</h2>
              <p>Most software asks a small contractor to change how they work. This goes the other way. It starts from modules already proven on live HV and battery storage work, then it is shaped around your people, your sites and your paperwork.</p>
              <ul className="ticks">
                <li>Only the modules you need, switched on when you need them</li>
                <li>New modules designed and built for your workflow</li>
                <li>Your company&apos;s name and branding, your own login</li>
                <li>AI that works on your data, not generic answers</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section tint" id="modules">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Modules</span>
              <h2>Switch on what you need. Build what you do not have.</h2>
            </div>
            <div className="mods">
              <div className="mod">
                <div className="mod-top"><span className="exp-n">01</span><span className="tog" aria-hidden="true"><i></i></span></div>
                <h3>Project resource management</h3>
                <p>People, crews and subcontractors across live projects on one view, with clashes shown before they reach site.</p>
              </div>
              <div className="mod">
                <div className="mod-top"><span className="exp-n">02</span><span className="tog" aria-hidden="true"><i></i></span></div>
                <h3>SAP and authorisation compliance</h3>
                <p>Who holds which authorisation, for which system and when it lapses, checked against the work they are booked on.</p>
              </div>
              <div className="mod">
                <div className="mod-top"><span className="exp-n">03</span><span className="tog" aria-hidden="true"><i></i></span></div>
                <h3>Personnel compliance</h3>
                <p>Cards, training, medicals and inductions per person, with expiries flagged before they stop someone working.</p>
              </div>
              <div className="mod">
                <div className="mod-top"><span className="exp-n">04</span><span className="tog" aria-hidden="true"><i></i></span></div>
                <h3>Equipment</h3>
                <p>Test equipment and safety kit in one register, with calibration and inspection dates.</p>
              </div>
              <div className="mod">
                <div className="mod-top"><span className="exp-n">05</span><span className="tog" aria-hidden="true"><i></i></span></div>
                <h3>Project planners</h3>
                <p>Programmes, stages and site attendance, planned and updated in one place.</p>
              </div>
              <div className="mod">
                <div className="mod-top"><span className="exp-n">06</span><span className="tog" aria-hidden="true"><i></i></span></div>
                <h3>AI tools</h3>
                <p>AI working on your own data: reading documents, drafting reports and answering questions about your projects.</p>
              </div>
              <div className="mod mod-own">
                <div className="mod-top"><span className="exp-n">+</span><span className="tag">Built for you</span></div>
                <h3>Your own module</h3>
                <p>Switching schedules, permits, test registers, client portals, quoting: if your team runs it on a spreadsheet today, it can be built as a module.</p>
              </div>
            </div>
            <p className="closer">Start small with one or two modules and add more as the business grows.</p>
          </div>
        </section>

        <section className="photo-band" aria-label="For small energy businesses">
          <div className="wrap">
            <p className="band-quote">Built for small energy businesses: HV contractors, battery storage installers, commissioning teams and energy consultancies.</p>
          </div>
        </section>

        <section className="band dark">
          <div className="wrap band-grid">
            <div className="stack">
              <span className="eyebrow">See it working</span>
              <h2>Try the platform with sample data.</h2>
            </div>
            <div className="stack">
              <p>The demo shows six modules working together: resource scheduling, credentials, equipment, planning and AI questions. Every name and figure in it is invented.</p>
              <p>The same platform runs daily for a UK high voltage contractor. A walkthrough of a live system is available on a call.</p>
              <div className="actions"><Link className="btn" href="/platform-demo">Open the demo</Link></div>
            </div>
          </div>
        </section>

        <section className="section" id="how">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">How it runs</span>
              <h2>From how you work today to your own system.</h2>
            </div>
            <div className="cols-4">
              <div className="step"><span className="n">Step 1</span><h3>Discovery</h3><p>We look at how your team plans, tracks and reports today, and where time and compliance risk are lost.</p></div>
              <div className="step"><span className="n">Step 2</span><h3>Design</h3><p>We agree which modules to switch on, what to build new, and set out the scope in writing.</p></div>
              <div className="step"><span className="n">Step 3</span><h3>Build and set-up</h3><p>The platform is configured on your people, sites and equipment, and your team is shown how to use it.</p></div>
              <div className="step"><span className="n">Step 4</span><h3>Run and grow</h3><p>Hosting, support and changes each month, with new modules added as the business needs them.</p></div>
            </div>
          </div>
        </section>

        <section className="section tint">
          <div className="wrap split split-rev">
            <div className="split-img">
              <Image src="/images/hv-switchgear-feeders.jpg" alt="" width={1050} height={1400} loading="lazy" />
            </div>
            <div className="split-text">
              <span className="eyebrow">Why Safe T</span>
              <h2>Built by someone who has run the sites.</h2>
              <p><strong>From site experience.</strong> Shaped by real project work: authorisations, subcontractors, tenders, regulators and deadlines.</p>
              <p><strong>Practical, not a rollout.</strong> Set up on your data in weeks, not a long software project.</p>
              <p><strong>Your data stays yours.</strong> How data is held and who can see it is agreed in writing before anything is set up.</p>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="wrap contact-grid">
            <div className="prose">
              <span className="eyebrow">Get in touch</span>
              <h2>Tell us how your team works today.</h2>
              <p className="muted">A few quick questions, no more than five. They will follow what you tell me.</p>
              <BriefAssistant sector="energy" />
            </div>
            <div className="aside-block">
              <span className="eyebrow">Prefer email?</span>
              <p className="addr">admin@safetconsultancy.co.uk</p>
              <div className="actions">
                <Link
                  className="btn"
                  href="mailto:admin@safetconsultancy.co.uk?subject=Bespoke%20platform%20enquiry&body=Company%20and%20sector%3A%0APeople%20and%20live%20projects%3A%0AWhat%20we%20run%20on%20spreadsheets%20today%3A%0AModules%20or%20features%20wanted%3A"
                >
                  Email an enquiry
                </Link>
                <WhatsAppButton message="Hi, I'd like to find out more about the Safe T management platform for energy businesses." />
              </div>
              <span className="k">Useful to include</span>
              <ul className="ticks">
                <li>What your company does: HV, battery storage, renewables, networks</li>
                <li>Roughly how many people and live projects</li>
                <li>What you run on spreadsheets, email or paper today</li>
                <li>Which modules interest you, or what you would want built</li>
              </ul>
              <dl className="facts-light" style={{width:"100%"}}>
                <div><dt>Phone</dt><dd><Link className="link" href="tel:+447598242015">+44 7598 242 015</Link></dd></div>
                <div><dt>Based</dt><dd>Glasgow, United Kingdom</dd></div>
              </dl>
            </div>
          </div>
        </section>

      </main>

      <SiteFooter variant="energy" />
    </>
  );
}
