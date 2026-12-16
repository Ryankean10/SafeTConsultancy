import Link from "next/link";

type Variant = "gate" | "marine" | "energy";

interface Props {
  variant?: Variant;
  currentPath?: string;
}

export default function SiteHeader({ variant = "marine", currentPath }: Props) {
  return (
    <header className="site-header dark">
      <div className="wrap bar">
        <Link className="brand" href="/" aria-label="Safe T Consultancy, home">
          <span className="brand-name">Safe T</span>
          <span className="brand-sub">Consultancy</span>
        </Link>

        {variant === "gate" && (
          <nav className="nav" aria-label="Main">
            <Link href="/marine">Marine</Link>
            <Link href="/energy">Energy</Link>
          </nav>
        )}

        {variant === "marine" && (
          <nav className="nav" aria-label="Main">
            <Link href="/services" aria-current={currentPath === "/services" ? "page" : undefined}>Services</Link>
            <Link href="/work" aria-current={currentPath === "/work" ? "page" : undefined}>Work</Link>
            <Link href="/about" aria-current={currentPath === "/about" ? "page" : undefined}>About</Link>
            <Link href="/energy">Energy</Link>
            <Link href="/contact" className="nav-cta" aria-current={currentPath === "/contact" ? "page" : undefined}>Send a brief</Link>
          </nav>
        )}

        {variant === "energy" && (
          <nav className="nav" aria-label="Main">
            <Link href="/energy#bespoke">Bespoke</Link>
            <Link href="/energy#modules">Modules</Link>
            <Link href="/platform-demo">Demo</Link>
            <Link href="/marine">Marine</Link>
            <Link href="/energy#contact" className="nav-cta">Get in touch</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
