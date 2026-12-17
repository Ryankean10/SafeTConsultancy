import Link from "next/link";
import WhatsAppButton from "@/components/WhatsAppButton";

type Variant = "marine" | "energy" | "gate";

interface Props {
  variant?: Variant;
  fine?: string;
}

export default function SiteFooter({ variant = "marine", fine }: Props) {
  const isMarine = variant !== "energy";

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot">
          <div>
            <Link className="brand" href="/" aria-label="Safe T Consultancy, home">
              <span className="brand-name">Safe T</span>
              <span className="brand-sub">Consultancy</span>
            </Link>
            {isMarine ? (
              <p>Technical project management for yachts. Glasgow, United Kingdom.</p>
            ) : (
              <p>Marine technical project management and AI business management for energy. Glasgow, United Kingdom.</p>
            )}
          </div>

          {isMarine ? (
            <div>
              <span className="k">Pages</span>
              <ul>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/work">Work</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
          ) : (
            <div>
              <span className="k">Sectors</span>
              <ul>
                <li><Link href="/marine">Marine</Link></li>
                <li><Link href="/energy">Energy</Link></li>
                <li><Link href="/energy#contact">Contact</Link></li>
              </ul>
            </div>
          )}

          <div>
            <span className="k">Contact</span>
            <ul>
              <li><Link href="mailto:admin@safetconsultancy.co.uk">admin@safetconsultancy.co.uk</Link></li>
              <li><Link href="tel:+447598242015">+44 7598 242 015</Link></li>
              <li>
                <WhatsAppButton
                  message={
                    variant === "energy"
                      ? "Hi, I'd like to find out more about the Safe T management platform for energy businesses."
                      : variant === "marine"
                        ? "Hi, I'd like to discuss a vessel with Safe T Consultancy."
                        : "Hi, I'd like to talk to Safe T Consultancy."
                  }
                />
              </li>
            </ul>
          </div>
        </div>
        <p className="fine">{fine ?? "\u00a9 2026 Safe T Consultancy Ltd."}</p>
      </div>
    </footer>
  );
}
