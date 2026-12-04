
import Link from "next/link";
import { company } from "../lib/company";

export function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    shield:
      "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11 M9 12l2 2 4-4",
    phone:
      "M22 16.9v3a2 2 0 0 1-2.2 2C10 21 3 14 2.1 4.2A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 3a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5l3 .7a2 2 0 0 1 1.7 2z",
    mail: "M3 5h18v14H3z M3 5l9 8 9-8",
    pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0 M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
    menu: "M3 6h18 M3 12h18 M3 18h18",
    check: "M5 12l4 4L19 6",
    clock:
      "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M12 6v6l4 2",
    list: "M5 3h14v18H5z M9 8h6 M9 12h6 M9 16h6",
    users:
      "M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M2 21v-3a6 6 0 0 1 12 0v3 M16 4a4 4 0 0 1 0 7 M17 14a5 5 0 0 1 5 5v2",
    dollar:
      "M12 2v20 M18 6H9a4 4 0 0 0 0 8h6a4 4 0 0 1 0 8H6",
    lock: "M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4",
  };

  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] || paths.check} />
    </svg>
  );
}

function Brand() {
  return (
    <Link href="/" className="vl-brand">
      <span className="vl-icon">
        <Icon name="shield" />
      </span>

      <span>
        <strong>
          Vertex<span>Insurance</span>
        </strong>
        <small>Insurance & Service Solutions</small>
      </span>
    </Link>
  );
}

export function LandingHeader() {
  return (
    <header className="vl-header">
      <div className="vl-wrap vl-nav">
        <Brand />

        <details className="vl-menu">
          <summary aria-label="Navigation">
            <Icon name="menu" />
          </summary>

          <nav>
            <Link href="/">Home</Link>
            <a href="#how-it-works">How It Works</a>
            <a href="#faq">FAQ</a>
            <a href={company.tel}>Call Now</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function LandingFooter() {
  return (
    <footer className="vl-footer">
      <div className="vl-wrap vl-footer-grid">

        {/* Company Information */}
        <div>
          <Brand />
          <p>
            Explore insurance coverage and home service
            options based on your needs.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3>QUICK LINKS</h3>
          <Link href="/">Home</Link>
          <a href="#how-it-works">How It Works</a>
          <a href="#faq">FAQ</a>
          <a href={company.tel}>Call Now</a>
        </div>

        {/* Legal Links */}
        <div>
          <h3>LEGAL</h3>

          <Link href="/privacy-policy">
            Privacy Policy
          </Link>

          <Link href="/terms-and-conditions">
            Terms of Service
          </Link>

          <Link href="/cookie-policy">
            Cookie Policy
          </Link>

          <Link href="/disclaimer">
            Disclaimer
          </Link>
        </div>

        {/* Contact Information */}
        <div>
          <h3>CONTACT</h3>

          <a className="vl-contact" href={company.tel}>
            <Icon name="phone" />
            {company.phone}
          </a>

          <div className="vl-contact">
            <Icon name="mail" />

            {company.email && (
              <a href={`mailto:${company.email}`}>
                {company.email}
              </a>
            )}
          </div>

          <div className="vl-contact">
            <Icon name="pin" />

            {company.address && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  company.address
                )}`}
              >
                {company.address}
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="vl-wrap vl-copyright">
        © {new Date().getFullYear()} Vertex Insurance Solution.
        All rights reserved.

        <p>
          Not affiliated with or endorsed by the U.S.
          government or HealthCare.gov. Availability,
          eligibility and pricing vary by provider and
          location. An inquiry does not guarantee coverage
          or service.
        </p>
      </div>
    </footer>
  );
}
