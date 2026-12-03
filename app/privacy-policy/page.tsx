
import Link from "next/link";
import CallButton from "../../components/CallButton";

export const metadata = {
  title: "Privacy Policy | Vertex Insurance Solution",
};

export default function PrivacyPolicy() {
  return (
    <article className="wrap section legal">
      <p className="eyebrow">VERTEX • LEGAL</p>

      <h1>Privacy Policy</h1>

      <p>
        This Privacy Policy describes how Vertex Insurance Solution
        collects, uses and handles personal information submitted
        through our website.
      </p>

      <h2>1. Information We Collect</h2>
      <p>
        We may collect your name, phone number, email address,
        ZIP code, selected service, inquiry details, IP address
        and browser information.
      </p>

      <h2>2. How We Use Your Information</h2>
      <p>
        We use your information to respond to inquiries, understand
        your requirements, connect you with relevant providers,
        maintain records and improve our website.
      </p>

      <h2>3. Information Sharing</h2>
      <p>
        Your information may be shared with relevant insurance
        providers, home service providers and technology partners
        for the purpose of processing your inquiry.
      </p>

      <h2>4. Cookies and Tracking Technologies</h2>
      <p>
        Our website may use cookies, analytics tools and advertising
        technologies to measure website performance and understand
        visitor interactions.
      </p>

      <h2>5. TrustedForm and Consent Verification</h2>
      <p>
        Where enabled, we may use ActiveProspect TrustedForm
        to document website and form interactions and generate
        consent verification certificates.
      </p>

      <h2>6. Data Retention and Security</h2>
      <p>
        Information retention depends on our service providers,
        operational requirements and applicable legal obligations.
        No method of online transmission is completely secure.
      </p>

      <h2>7. Your Privacy Rights</h2>
      <p>
        Subject to applicable law, you may request access,
        correction or deletion of your personal information,
        withdraw consent to future communications or exercise
        applicable opt-out rights.
      </p>

      <h2>8. Third-Party Websites</h2>
      <p>
        Third-party providers may have their own privacy policies
        and information-handling practices.
      </p>

      <h2>9. Contact Us</h2>
      <p>
        For questions or requests regarding this Privacy Policy,
        please contact Vertex Insurance Solution.
      </p>

      <CallButton />

      <p>
        <Link href="/terms-and-conditions">
          Terms &amp; Conditions
        </Link>
      </p>
    </article>
  );
}
