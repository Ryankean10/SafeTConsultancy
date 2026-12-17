import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CopyEmailButton from "./CopyEmailButton";
import BriefAssistant from "@/components/BriefAssistant";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Contact | Safe T Consultancy",
  description:
    "Send a short brief to Safe T Consultancy: vessel, stage, and what is wrong or planned.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader variant="marine" currentPath="/contact" />

      <main id="main">

        <section className="page-hero dark">
          <div className="wrap">
            <span className="eyebrow">Contact</span>
            <h1>Send a short brief.</h1>
            <p className="lede">A few lines is enough. We take the rest on a scoping call, and you get a written scope before any work starts.</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap contact-grid">

            <div className="prose">
              <h2>A few quick questions.</h2>
              <p className="muted">No more than five, and they will follow what you tell me. It takes a couple of minutes.</p>
              <BriefAssistant sector="marine" />
            </div>

            <div className="aside-block">
              <span className="eyebrow">Prefer email?</span>
              <p className="addr">admin@safetconsultancy.co.uk</p>
              <div className="actions">
                <Link
                  className="btn"
                  href="mailto:admin@safetconsultancy.co.uk?subject=Brief%20for%20Safe%20T%20Consultancy&body=Vessel%20length%20and%20yard%3A%0AStage%20(build%2C%20delivered%2C%20refit)%3A%0AWhat%20is%20wrong%20or%20planned%3A%0AMy%20role%3A%0AKey%20dates%3A"
                >
                  Email a brief
                </Link>
                <CopyEmailButton />
                <WhatsAppButton message="Hi, I'd like to discuss a vessel with Safe T Consultancy." />
              </div>
              <span className="k">Useful to include</span>
              <ul className="ticks">
                <li>The vessel&apos;s length, and the yard or builder</li>
                <li>Where it is: under construction, delivered, or heading into a refit</li>
                <li>What has gone wrong, or what is planned</li>
                <li>Your role: captain, manager, owner&apos;s representative or adviser</li>
                <li>Any dates that matter, such as delivery, the end of a warranty period or a yard slot</li>
              </ul>
              <dl className="facts-light" style={{width:"100%"}}>
                <div><dt>Phone</dt><dd><Link className="link" href="tel:+447598242015">+44 7598 242 015</Link></dd></div>
                <div><dt>Based</dt><dd>Glasgow, United Kingdom</dd></div>
                <div><dt>Working</dt><dd>On the vessel, in the Mediterranean and the US</dd></div>
              </dl>
            </div>

          </div>
        </section>

      </main>

      <SiteFooter variant="marine" />
    </>
  );
}
