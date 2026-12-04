
import Link from "next/link";

export default function Page() {
  return (
    <article className="wrap section legal">

      <h1>Cookie Policy</h1>

      <p>
        Our website may use browser storage and similar
        technologies for website functionality, analytics,
        advertising and consent documentation where
        configured.
      </p>

      <p>
        Your browser settings allow you to manage cookies.
        Disabling cookies may affect functionality.
      </p>

      <p>
        For more information about data handling, see our{" "}
        <Link href="/privacy-policy">
          Privacy Policy
        </Link>
        .
      </p>

    </article>
  );
}
