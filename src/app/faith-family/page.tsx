import type { Metadata } from "next";
import { FAITH_FAMILY_PROGRAMMES } from "@/data/content";
import { PageHero } from "@/components/sections/PageHero";
import { PendingNote } from "@/components/ui/PendingNote";

export const metadata: Metadata = {
  title: "Faith & Family | Commandery 1016 & Laux 881",
  description:
    "Family-focused initiatives, faith formation, charitable programmes and community activities from Commandery 1016 and Laux 881.",
  openGraph: {
    title: "Faith & Family | Commandery 1016 & Laux 881",
    description:
      "Family-focused initiatives, faith formation, charitable programmes and community activities from Commandery 1016 and Laux 881.",
    type: "website",
  },
};

export default function FaithFamilyPage() {
  return (
    <>
      <PageHero
        eyebrow="Faith & Family"
        headingLines={[
          [
            { text: "Stronger faith." },
            { text: "Stronger families.", italic: true },
            { text: "Stronger communities." },
          ],
        ]}
        lead="Faith finds expression in how we treat our families, serve our neighbours, and contribute to our communities."
      />

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow" data-reveal="">
              Our Approach
            </span>
            <h2 className="h2" data-reveal="">
              Faith lived at home and in the community.
            </h2>
            <p className="lead" style={{ marginTop: 24 }} data-reveal="">
              This page features approved family-focused initiatives, faith
              formation, charitable programmes, and community activities
              supported by either unit or undertaken together.
            </p>
          </div>
          <div className="media reveal-mask">
            <div className="media-placeholder">
              <div>Approved family programme photograph</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" data-reveal="">
              Programmes
            </span>
            <h2 className="h2" data-reveal="">
              Current initiatives
            </h2>
          </div>

          <div className="grid grid-3" data-stagger="110">
            {FAITH_FAMILY_PROGRAMMES.map((programme) => (
              <article className="pillar" key={programme.title} data-reveal="">
                <div style={{ marginBottom: 22 }}>
                  <span className={`unit-badge ${programme.badgeClass}`}>
                    {programme.badgeLabel}
                  </span>
                </div>
                <h3 className="h3">{programme.title}</h3>
                <p style={{ marginTop: 12 }}>{programme.description}</p>
                <p style={{ marginTop: 12, fontSize: 14 }}>
                  <strong>Organizer:</strong> <span className="tbc">TBC</span> ·{" "}
                  <strong>Audience:</strong> <span className="tbc">TBC</span>
                </p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 40 }}>
            <PendingNote title="Guidance:">
              describe each programme using wording approved by the responsible
              unit, and clearly identify its organizer and intended audience.
            </PendingNote>
          </div>
        </div>
      </section>
    </>
  );
}
