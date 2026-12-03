
"use client";

import { useState } from "react";
import Link from "next/link";
import Script from "next/script";

export default function LeadForm({
  campaign,
}: {
  campaign: string;
}) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <form
      className="form"
      onSubmit={async (e) => {
        e.preventDefault();

        const data = Object.fromEntries(
          new FormData(e.currentTarget)
        );

        setBusy(true);
        setStatus("");

        try {
          const r = await fetch("/api/leads", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              ...data,
              campaign,
            }),
          });

          if (!r.ok) {
            throw Error(
              "Submission unavailable. Please call us instead."
            );
          }

          setStatus("Thank you. Your inquiry was submitted.");
        } catch {
          setStatus(
            "Submission unavailable. Please call us instead."
          );
        } finally {
          setBusy(false);
        }
      }}
    >
      <h2>Request information</h2>
      <p>Tell us how we can help.</p>

      {/* TrustedForm Integration */}
      {process.env.NEXT_PUBLIC_TRUSTEDFORM_SCRIPT_URL && (
        <Script
          id="trustedform"
          src={process.env.NEXT_PUBLIC_TRUSTEDFORM_SCRIPT_URL}
          strategy="afterInteractive"
        />
      )}

      <label>
        Full name
        <input
          name="name"
          autoComplete="name"
          required
          maxLength={120}
        />
      </label>

      <label>
        Phone
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          maxLength={30}
        />
      </label>

      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={200}
        />
      </label>

      <label>
        ZIP code
        <input
          name="zip"
          inputMode="numeric"
          pattern="[0-9]{5}"
          required
        />
      </label>

      <label>
        How can we help?
        <textarea
          name="message"
          rows={3}
          maxLength={1000}
        />
      </label>

      {/* Consent */}
      <label className="consent">
        <input
          type="checkbox"
          name="consent"
          value="yes"
          required
        />
        I request a response from Vertex Insurance Solution
        regarding this inquiry. I understand submitting this
        form does not purchase insurance or book a service.
      </label>

      {/* Privacy Policy and Terms & Conditions */}
      <p className="form-legal">
        Please review our{" "}
        <Link
          href="/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Privacy Policy
        </Link>
        {" "}and{" "}
        <Link
          href="/terms-and-conditions"
          target="_blank"
          rel="noopener noreferrer"
        >
          Terms &amp; Conditions
        </Link>
        .
      </p>

      {/* Submit Button */}
      <button
        type="submit"
        className="primary"
        disabled={busy}
      >
        {busy ? "Submitting…" : "Submit inquiry →"}
      </button>

      <p role="status">{status}</p>
    </form>
  );
}
