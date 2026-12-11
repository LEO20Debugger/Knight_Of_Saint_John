import { Suspense, type CSSProperties } from "react";
import type { Metadata } from "next";
import { JOIN_FAQS, JOIN_STEPS } from "@/data/content";
import { PageHero } from "@/components/sections/PageHero";
import { ExpressInterestForm } from "@/components/forms/ExpressInterestForm";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const metadata: Metadata = {
  title: "Express Interest in Membership | Commandery 1016 & Laux 881",
  description:
    "Make an initial enquiry about membership of Commandery 1016 or Laux 881, Knights of St. John International.",
  openGraph: {
    title: "Express Interest in Membership | Commandery 1016 & Laux 881",
    description:
      "Make an initial enquiry about membership of Commandery 1016 or Laux 881, Knights of St. John International.",
    type: "website",
  },
};

export default function JoinPage() {
  return (
    <>
      <PageHero
        eyebrow="Join / Express Interest"
        headingLines={[
          [
            { text: "Your faith. Your calling." },
            { text: "Your community.", italic: true },
          ],
        ]}
        lead="Interested in learning more about Knights of St. John International and the work of Commandery 1016 or Laux 881? Make an initial enquiry and we’ll connect you with the right unit."
      />

      <section className="section">
        <div className="container split split--top">
          <div className="sticky">
            <span className="eyebrow" data-reveal="">
              Before You Begin
            </span>
            <h2 className="h2" data-reveal="">
              This is a first conversation, not an application.
            </h2>
            <p className="lead" style={{ marginTop: 24 }} data-reveal="">
              Submitting an expression of interest is not an official membership
              application and does not guarantee admission. An authorized
              representative will contact you, explain the relevant eligibility
              criteria and responsibilities, and advise you on the next steps.
            </p>
            <p
              className="muted"
              style={{ marginTop: 20, fontSize: 14 }}
              data-reveal=""
            >
              Please do not send identity documents or confidential information
              through this form.
            </p>
          </div>

          <div className="form-card" data-reveal="">
            <Suspense fallback={<div className="muted">Loading form…</div>}>
              <ExpressInterestForm />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" data-reveal="">
              What Happens Next
            </span>
            <h2 className="h2" data-reveal="">
              After you submit.
            </h2>
          </div>
          <div className="steps">
            {JOIN_STEPS.map((step, index) => (
              <div
                className="step"
                key={step.title}
                style={{ "--d": `${index * 150}ms` } as CSSProperties}
                data-reveal=""
              >
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split--top">
          <div>
            <span className="eyebrow" data-reveal="">
              FAQ
            </span>
            <h2 className="h2" data-reveal="">
              Frequently asked questions
            </h2>
          </div>
          <FaqAccordion items={JOIN_FAQS} />
        </div>
      </section>
    </>
  );
}
