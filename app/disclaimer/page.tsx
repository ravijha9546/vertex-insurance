
import Link from "next/link";

export default function Page() {
  return (
    <article className="wrap section legal">

      <h1>Disclaimer</h1>

      <p>
        Vertex Insurance Solution provides information
        and inquiry services.
      </p>

      <p>
        This website is not affiliated with or endorsed
        by the U.S. government or HealthCare.gov.
      </p>

      <p>
        Coverage, eligibility, pricing and home service
        availability depend on the provider and location.
        An inquiry does not guarantee enrollment,
        coverage or a service booking.
      </p>

      <p>
        Review provider credentials and applicable
        terms before making a decision.
      </p>

      <p>
        See our{" "}
        <Link href="/terms-and-conditions">
          Terms of Service
        </Link>
        .
      </p>

    </article>
  );
}
