
import { notFound } from "next/navigation";
import { campaigns } from "../../../lib/campaigns";
import CallButton from "../../../components/CallButton";
import LeadForm from "../../../components/LeadForm";

import {
  Icon,
  LandingHeader,
  LandingFooter,
} from "../../../components/LandingChrome";

import { company } from "../../../lib/company";
import "./landing.css";

type CampaignContent = {
  headline: string;
  accent: string;
  benefits: string[];
  faq: [string, string][];
};

const content: Record<string, CampaignContent> = {
  aca: {
    headline: "Affordable Health Insurance",
    accent: "Made Simple",
    benefits: [
      "Potential premium tax credits|Financial assistance depends on household circumstances and eligibility.",
      "Essential health benefits|Marketplace plans cover essential categories of care.",
      "Pre-existing conditions|ACA-compliant plans cannot deny coverage based on medical history.",
      "Individual & family plans|Explore coverage for your household.",
      "Enrollment options|Enrollment depends on applicable enrollment periods and eligibility.",
      "Compare plan details|Review premiums, deductibles and provider networks.",
    ],
    faq: [
      [
        "What is the ACA?",
        "The Affordable Care Act established health insurance marketplaces and financial assistance for eligible applicants.",
      ],
      [
        "Do I qualify for subsidies?",
        "Eligibility depends on income, household size and other factors.",
      ],
      [
        "When can I enroll?",
        "During open enrollment or a qualifying special enrollment period. Check HealthCare.gov or your state marketplace.",
      ],
    ],
  },

  u65: {
    headline: "Health Insurance Under 65",
    accent: "Made Simple",
    benefits: [
      "Individual coverage|Explore options for yourself.",
      "Family coverage|Consider your household needs.",
      "Plan costs|Compare premiums and out-of-pocket costs.",
      "Provider networks|Check whether your doctors participate.",
      "Prescription coverage|Review medication benefits.",
      "Enrollment guidance|Ask about eligibility and enrollment periods.",
    ],
    faq: [
      [
        "Who is under-65 coverage for?",
        "People under 65 exploring individual or family health coverage.",
      ],
      [
        "Are all plans ACA-compliant?",
        "No. Confirm the plan type, exclusions and benefits before enrolling.",
      ],
    ],
  },

  auto: {
    headline: "Auto Insurance",
    accent: "Made Simple",
    benefits: [
      "Liability coverage|Explore protection for covered damage to others.",
      "Collision coverage|Ask about covered collision damage.",
      "Comprehensive coverage|Review protection for covered non-collision events.",
      "Deductible options|Compare out-of-pocket costs.",
      "Vehicle needs|Discuss your vehicle and driving circumstances.",
      "Policy comparison|Review limits, exclusions and premiums.",
    ],
    faq: [
      [
        "What affects my premium?",
        "Location, vehicle, driving history and coverage choices may affect pricing.",
      ],
      [
        "Does an inquiry start coverage?",
        "No. Coverage requires an accepted policy.",
      ],
    ],
  },

  roofing: {
    headline: "Reliable Roofing Options",
    accent: "Made Simple",
    benefits: [
      "Roof inspections|Discuss visible damage and inspection needs.",
      "Roof repairs|Ask about repair options.",
      "Roof replacement|Explore replacement materials.",
      "Leak concerns|Describe signs of water entry.",
      "Project estimates|Request details about costs and scope.",
      "Provider credentials|Verify licensing and insurance before hiring.",
    ],
    faq: [
      [
        "Can I request a roof inspection?",
        "Ask a provider about availability in your area.",
      ],
      [
        "Is pricing guaranteed?",
        "No. Pricing depends on the property and provider assessment.",
      ],
    ],
  },

  plumbing: {
    headline: "Plumbing Services",
    accent: "Made Simple",
    benefits: [
      "Leak repairs|Discuss leaking pipes and fixtures.",
      "Drain issues|Ask about blocked or slow drains.",
      "Fixture installation|Explore replacement options.",
      "Water heater concerns|Discuss repair or replacement needs.",
      "Service estimates|Ask for pricing before work begins.",
      "Provider credentials|Verify local licensing and insurance.",
    ],
    faq: [
      [
        "Can I request urgent help?",
        "Contact a provider directly to confirm availability.",
      ],
      [
        "Does submitting a form book service?",
        "No. Confirm scheduling directly with the provider.",
      ],
    ],
  },

  hvac: {
    headline: "Heating & Cooling Services",
    accent: "Made Simple",
    benefits: [
      "AC repairs|Discuss cooling system problems.",
      "Heating repairs|Ask about heating concerns.",
      "System maintenance|Explore routine maintenance.",
      "New installation|Compare equipment options.",
      "Energy efficiency|Ask about equipment efficiency ratings.",
      "Service estimates|Review costs and provider credentials.",
    ],
    faq: [
      [
        "Can I request HVAC maintenance?",
        "Ask a provider about service availability.",
      ],
      [
        "Can I get a replacement estimate?",
        "A provider can assess your system and explain options.",
      ],
    ],
  },
};

// export function generateStaticParams() {
//   return campaigns.map((c) => ({
//     slug: c.slug,
//   }));
// }
export function generateStaticParams() {
  return campaigns
    .filter((c) => c.slug !== "water-damage")
    .map((c) => ({
      slug: c.slug,
    }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const c = campaigns.find((c) => c.slug === slug);
  const d = content[slug];

  if (!c || !d) {
    notFound();
  }

  return (
    <div className="vl" id="top">

      {/* Header */}
      <LandingHeader />

      {/* Hero Section */}
      <section className="vl-hero">
        <div className="vl-wrap">

          <span className="vl-pill green">
            <Icon name="shield" />
            {c.name} Options
          </span>

          <h1>
            {d.headline} <em>{d.accent}</em>
          </h1>

          <p>
            {c.description} {c.detail}
          </p>

          <CallButton />

          <small>
            Discuss your options · No purchase required
          </small>

          <div className="vl-check">
            <Icon name="check" />
            No SSN requested on this inquiry form
          </div>

          <a
            className="vl-down"
            href="#benefits"
            aria-label="Explore benefits"
          >
            ⌄
          </a>
        </div>
      </section>

      {/* Trust Section */}
      <section className="vl-wrap vl-trust">
        {[
          "Explore available options",
          "No purchase required",
          "Review provider details",
          "Privacy information available",
        ].map((item, i) => (
          <div key={item}>
            <span className="vl-mini">
              <Icon
                name={["shield", "check", "list", "lock"][i]}
              />
            </span>

            <strong>{item}</strong>
          </div>
        ))}
      </section>

      {/* Benefits Section */}
      <section
        id="benefits"
        className="vl-wrap vl-section"
      >
        <div className="vl-heading">

          <span className="vl-pill">
            Why Choose {c.name}
          </span>

          <h2>Explore Options That Fit Your Needs</h2>

          <p>{c.detail}</p>
        </div>

        <div className="vl-grid">
          {d.benefits.map((benefit, i) => {
            const [title, desc] = benefit.split("|");

            return (
              <article className="vl-card" key={title}>

                <span className={`vl-icon tone-${i}`}>
                  <Icon
                    name={[
                      "dollar",
                      "list",
                      "shield",
                      "users",
                      "clock",
                      "check",
                    ][i]}
                  />
                </span>

                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            );
          })}
        </div>

        <div className="vl-panel">
          <h3>Make an Informed Choice</h3>

          <p>
            Review eligibility, provider credentials,
            costs and terms before making a decision.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="vl-process vl-section"
      >
        <div className="vl-wrap">

          <div className="vl-heading">
            <span className="vl-pill green">
              Simple Process
            </span>

            <h2>How It Works</h2>

            <p>
              Four straightforward steps to explore
              your options.
            </p>
          </div>

          <div className="vl-grid steps">
            {[
              [
                "Call Us",
                "Contact us to discuss your inquiry.",
              ],
              [
                "Tell Us About Your Needs",
                "Share basic information relevant to your request.",
              ],
              [
                "Explore Your Options",
                "Ask about availability, eligibility and costs.",
              ],
              [
                "Choose Your Next Step",
                "Review the details before deciding.",
              ],
            ].map(([title, desc], i) => (
              <article className="vl-card" key={title}>

                <span className="vl-icon vl-step">
                  <Icon
                    name={[
                      "phone",
                      "list",
                      "shield",
                      "check",
                    ][i]}
                  />
                  <b>{i + 1}</b>
                </span>

                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>

          <div className="vl-center">
            <CallButton />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="vl-section vl-faq">
        <div className="vl-wrap">

          <div className="vl-heading">
            <span className="vl-pill">FAQ</span>

            <h2>Frequently Asked Questions</h2>

            <p>Learn more about {c.name}.</p>
          </div>

          {[
            ...d.faq,
            [
              "How is my information handled?",
              "Please review our Privacy Policy for details.",
            ],
            [
              "Can I speak with someone?",
              "Use the call button to contact us.",
            ],
          ].map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Existing Lead Form */}
      <section className="vl-wrap vl-section vl-form">
        <LeadForm campaign={c.slug} />
      </section>

      {/* Final Call To Action */}
      <section className="vl-final vl-section">
        <div className="vl-wrap">

          <div className="vl-heading">
            <h2>Ready to Get Started?</h2>

            <p>
              Call now to discuss your options.
              No purchase required.
            </p>

            <CallButton />
          </div>

          <div className="vl-grid">
            {[
              [
                "phone",
                "Talk to Us",
                company.phone,
              ],
              [
                "lock",
                "Privacy Information",
                "Review our privacy policy before submitting information.",
              ],
              [
                "clock",
                "Simple Next Steps",
                "Ask about availability and your options.",
              ],
            ].map(([icon, title, desc]) => (
              <article className="vl-card" key={title}>

                <span className="vl-icon tone-0">
                  <Icon name={icon} />
                </span>

                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <LandingFooter />

      {/* Back To Top */}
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
