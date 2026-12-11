import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PendingNote } from "@/components/ui/PendingNote";

export const metadata: Metadata = {
  title: "Privacy Notice | Commandery 1016 & Laux 881",
  description:
    "How the joint website of Commandery 1016 and Laux 881 collects, uses and protects personal information.",
  openGraph: {
    title: "Privacy Notice | Commandery 1016 & Laux 881",
    description:
      "How the joint website of Commandery 1016 and Laux 881 collects, uses and protects personal information.",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy Notice"
        headingLines={[
          [{ text: "Privacy" }, { text: "notice.", italic: true }],
        ]}
        lead="How we handle the information you share with us."
      />

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: "72ch", marginBottom: 40 }}>
            <PendingNote title="Draft structure only.">
              The final privacy notice, consent wording, retention approach and
              access permissions must be approved before launch.
            </PendingNote>
          </div>

          <div className="prose" data-reveal="">
            <h2>What we collect</h2>
            <p>
              Information you submit through the expression-of-interest and
              contact forms.
            </p>
            <h2>How we use it</h2>
            <p>
              To respond to your enquiry and route it to the relevant unit’s
              authorized representative.
            </p>
            <h2>Who can access it</h2>
            <p>
              Authorized officers of the selected unit and authorized
              joint-website administrators only.
            </p>
            <h2>How long we keep it</h2>
            <p>Retention period to be confirmed.</p>
            <h2>Your choices</h2>
            <p>
              How to request access, correction or deletion — contact details to
              be confirmed.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
