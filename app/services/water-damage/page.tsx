
import Image from "next/image";
import {
  Icon,
  LandingHeader,
  LandingFooter,
} from "../../../components/LandingChrome";

import LeadForm from "../../../components/LeadForm";
import { company } from "../../../lib/company";

import "../[slug]/landing.css";
import "./water-damage.css";

export const metadata = {
  title: "Water Damage Restoration | Vertex Insurance Solution",
  description:
    "Explore water damage cleanup, water extraction, drying and property restoration services in your area.",
};

const benefits = [
  {
    icon: "check",
    title: "Water Removal",
    description:
      "Get help with standing water removal and water extraction.",
  },
  {
    icon: "clock",
    title: "Drying & Dehumidification",
    description:
      "Remove excess moisture to help prevent further property damage.",
  },
  {
    icon: "shield",
    title: "Property Damage Repair",
    description:
      "Explore repair options for damaged walls, floors and other affected areas.",
  },
  {
    icon: "check",
    title: "Mold Prevention",
    description:
      "Address excess moisture to help reduce the risk of mold growth.",
  },
  {
    icon: "users",
    title: "Residential & Commercial",
    description:
      "Explore restoration solutions for homes and commercial properties.",
  },
  {
    icon: "list",
    title: "Restoration Guidance",
    description:
      "Understand the restoration process and discuss your next steps.",
  },
];

const steps = [
  {
    icon: "phone",
    title: "Call Us",
    description:
      "Reach out to discuss your water damage concerns.",
  },
  {
    icon: "list",
    title: "Share the Details",
    description:
      "Tell us about the affected areas and your property.",
  },
  {
    icon: "users",
    title: "Explore Local Services",
    description:
      "Ask about restoration providers and availability in your area.",
  },
  {
    icon: "shield",
    title: "Start Restoration",
    description:
      "Confirm pricing and arrange service directly with your provider.",
  },
];

const faqs = [
  {
    question: "What types of water damage can you help with?",
    answer:
      "You can inquire about damage caused by burst pipes, flooding, leaking appliances, overflowing fixtures and other water-related incidents.",
  },
  {
    question: "How quickly can a provider respond?",
    answer:
      "Response times depend on your location, the severity of the damage and provider availability.",
  },
  {
    question: "Can I get help with my insurance claim?",
    answer:
      "Ask your restoration provider about damage documentation. Contact your insurance company to confirm coverage and claim requirements.",
  },
  {
    question: "Is mold removal included?",
    answer:
      "Mold remediation may require separate assessment and services. Confirm the scope with your provider.",
  },
  {
    question: "How much does water damage restoration cost?",
    answer:
      "Costs depend on the affected area, severity of damage, materials and restoration work required.",
  },
  {
    question: "Does submitting an inquiry book a service?",
    answer:
      "No. Submitting an inquiry does not guarantee availability, pricing or a confirmed service appointment.",
  },
];

function WaterCallButton({
  text,
}: {
  text?: string;
}) {
  return (
    <a href={company.tel} className="wd-call">
      <Icon name="phone" />
      {text || `Call Now: ${company.phone}`}
    </a>
  );
}

export default function WaterDamagePage() {
  return (
    <div className="vl wd" id="top">

      <LandingHeader />

      {/* HERO SECTION */}

      <section className="wd-hero">
        <div className="vl-wrap wd-hero-grid">

          <div className="wd-hero-content">

            <span className="wd-pill">
              <Icon name="shield" />
              Water Damage Restoration Services
            </span>

            <h1>
              Water Damage?
              <br />
              Get Help With
              <br />
              <span>Restoration Today.</span>
            </h1>

            <p>
              From unexpected flooding to burst pipes
              and water leaks, explore professional
              cleanup and restoration services for
              your property.
            </p>

            <WaterCallButton />

            <div className="wd-checks">
              <span>
                <Icon name="check" />
                Local Service Options
              </span>

              <span>
                <Icon name="check" />
                No Purchase Required
              </span>

              <span>
                <Icon name="check" />
                Restoration Guidance
              </span>
            </div>

          </div>

          <div className="wd-hero-image">

            <Image
              src="/images/water-damage.jpg"
              alt="Water extraction and drying equipment in a water-damaged home"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="wd-image"
            />

            <div className="wd-image-label">
              <Icon name="clock" />
              <div>
                <strong>Water Damage Help</strong>
                <small>Ask about local availability</small>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SERVICE HIGHLIGHTS */}

      <section className="wd-trust">
        <div className="vl-wrap wd-trust-grid">

          {[
            ["shield", "Local Service Options"],
            ["clock", "Response Availability"],
            ["check", "Water Cleanup"],
            ["list", "Property Restoration"],
          ].map(([icon, title]) => (
            <div className="wd-trust-item" key={title}>
              <Icon name={icon} />
              <strong>{title}</strong>
            </div>
          ))}

        </div>
      </section>

      {/* BENEFITS SECTION */}

      <section
        className="vl-wrap wd-section"
        id="benefits"
      >

        <div className="wd-heading">

          <span className="wd-pill">
            Why Choose Water Restoration
          </span>

          <h2>
            Complete{" "}
            <span>Water Damage Solutions</span>
          </h2>

          <p>
            From water extraction to property repair,
            explore services that address your
            restoration needs.
          </p>

        </div>

        <div className="wd-benefits-grid">

          {benefits.map((benefit) => (
            <article
              className="wd-benefit-card"
              key={benefit.title}
            >

              <div className="wd-card-icon">
                <Icon name={benefit.icon} />
              </div>

              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>

            </article>
          ))}

        </div>

      </section>

      {/* PROCESS AND FORM */}

      <section
        className="wd-process wd-section"
        id="how-it-works"
      >

        <div className="vl-wrap wd-process-layout">

          <div>

            <div className="wd-heading">

              <span className="wd-pill">
                Simple Process
              </span>

              <h2>How It Works</h2>

              <p>
                Four simple steps to explore
                water damage restoration services.
              </p>

            </div>

            <div className="wd-steps">

              {steps.map((step, index) => (
                <article
                  className="wd-step"
                  key={step.title}
                >

                  <div className="wd-step-icon">

                    <span className="wd-step-number">
                      {index + 1}
                    </span>

                    <Icon name={step.icon} />

                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                </article>
              ))}

            </div>

            <div className="wd-center">
              <WaterCallButton
                text="Call Now to Get Started"
              />
            </div>

          </div>

          {/* Existing Lead Form and TrustedForm */}

          <div className="wd-form" id="request">

            <LeadForm campaign="water-damage" />

          </div>

        </div>

      </section>

      {/* FAQ SECTION */}

      <section
        className="vl-wrap wd-section wd-faq"
        id="faq"
      >

        <div className="wd-heading">

          <span className="wd-pill">FAQ</span>

          <h2>Frequently Asked Questions</h2>

          <p>
            Common questions about water damage
            cleanup and restoration.
          </p>

        </div>

        <div className="wd-faq-list">

          {faqs.map((faq) => (
            <details key={faq.question}>

              <summary>
                {faq.question}
                <span>⌄</span>
              </summary>

              <p>{faq.answer}</p>

            </details>
          ))}

        </div>

      </section>

      {/* FINAL CALL TO ACTION */}

      <section className="wd-final">

        <div className="vl-wrap wd-final-grid">

          <div>

            <h2>
              Dealing With Water Damage?
              <br />
              Get Help Today.
            </h2>

            <p>
              Call to discuss your property damage
              and explore available restoration
              services in your area.
            </p>

          </div>

          <div>

            <WaterCallButton />

            <small>
              Service availability varies by location.
            </small>

          </div>

        </div>

      </section>

      {/* Existing Footer */}

      <LandingFooter />

      <a
        className="vl-top"
        href="#top"
        aria-label="Back to top"
      >
        ⌃
      </a>

    </div>
  );
}
