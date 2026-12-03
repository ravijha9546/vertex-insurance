
import Link from "next/link";
import CallButton from "../../components/CallButton";

export const metadata = {
  title: "Terms & Conditions | Vertex Insurance Solution",
};

export default function TermsAndConditions() {
  return (
    <article className="wrap section legal">
      <p className="eyebrow">VERTEX • LEGAL</p>

      <h1>Terms &amp; Conditions</h1>

      <p>
        These Terms and Conditions govern your use of the
        Vertex Insurance Solution website.
      </p>

      <h2>1. Website Services</h2>
      <p>
        Our website provides information and inquiry services
        related to ACA Health Insurance, Under 65 Health Insurance,
        Auto Insurance, Roofing, Plumbing and HVAC.
      </p>

      <h2>2. Insurance Disclaimer</h2>
      <p>
        Insurance coverage, premiums, eligibility and benefits
        depend on the applicable insurance provider and policy.
        This website is not a government marketplace.
        Submitting an inquiry does not guarantee coverage,
        enrollment or eligibility.
      </p>

      <h2>3. Home Service Disclaimer</h2>
      <p>
        Roofing, Plumbing and HVAC service availability, pricing
        and warranties depend on individual service providers.
        Users should verify provider credentials before purchasing
        any service.
      </p>

      <h2>4. User Responsibilities</h2>
      <p>
        Users must provide accurate information and must not
        submit fraudulent inquiries or personal information
        without proper authorization.
      </p>

      <h2>5. Communications</h2>
      <p>
        By submitting an inquiry and providing the applicable
        consent, you request contact regarding that inquiry.
        You may request that future communications stop.
        Submitting a form does not constitute a purchase.
      </p>

      <h2>6. Third-Party Providers</h2>
      <p>
        Third-party insurance and home service providers may
        have their own terms, conditions and privacy policies.
      </p>

      <h2>7. Limitation of Liability</h2>
      <p>
        To the extent permitted by applicable law, we do not
        guarantee uninterrupted website availability or
        specific service outcomes. Nothing in these terms
        excludes rights that cannot lawfully be excluded.
      </p>

      <h2>8. Privacy Policy</h2>
      <p>
        Please review our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>{" "}
        to understand how personal information is handled.
      </p>

      <h2>9. Changes to These Terms</h2>
      <p>
        These Terms and Conditions may be updated periodically.
        Updated terms will be published on this website.
      </p>

      <h2>10. Contact Us</h2>
      <p>
        For questions regarding these Terms and Conditions,
        please contact Vertex Insurance Solution.
      </p>

      <CallButton />
    </article>
  );
}
