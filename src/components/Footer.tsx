import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Image
              src="/logo/vatatu-logo-reversed.svg"
              alt="Vatatu Limited"
              className="footer-logo"
              width={105}
              height={36}
            />
            <p className="footer-summary">
              Software for family, people, and growth. A UK software house building products,
              bespoke web applications, APIs, and cloud platforms.
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <Link href="/#working-on">What we&apos;re working on</Link>
            <Link href="/#work">Selected work</Link>
            <Link href="/#why-vatatu">Why Vatatu</Link>
            <Link href="/privacy">Privacy notice</Link>
          </nav>
        </div>

        <div className="legal-details">
          <p>Vatatu Limited. Registered in England and Wales. Company number 17618314.</p>
        </div>
      </div>
    </footer>
  );
}
