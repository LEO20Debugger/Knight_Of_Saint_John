import type { Metadata } from "next";
import { ACTIVITY_PILLARS } from "@/data/content";
import { PageHero } from "@/components/sections/PageHero";
import { FilterableActivities } from "@/components/sections/FilterableActivities";

export const metadata: Metadata = {
  title: "Faith, Charity and Service | Commandery 1016 & Laux 881",
  description:
    "Spiritual growth, charity and outreach, ceremonial service, fellowship and family initiatives by Commandery 1016 and Laux 881.",
  openGraph: {
    title: "Faith, Charity and Service | Commandery 1016 & Laux 881",
    description:
      "Spiritual growth, charity and outreach, ceremonial service, fellowship and family initiatives by Commandery 1016 and Laux 881.",
    type: "website",
  },
};

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Activities"
        headingLines={[
          [{ text: "Faith, charity" }, { text: "and service.", italic: true }],
        ]}
        lead="Genuine activities undertaken by each unit — every item clearly identifies whether it relates to Commandery 1016, Laux 881, or a joint initiative."
      />

      <section className="section">
        <div
          className="container"
          style={{ display: "grid", gap: "clamp(70px,9vw,130px)" }}
        >
          {ACTIVITY_PILLARS.map((pillar) => {
            const mediaToneClass =
              pillar.tone === "red"
                ? " media--red"
                : pillar.tone === "gold"
                  ? " media--gold"
                  : "";
            return (
              <div className="split" id={pillar.id} key={pillar.id}>
                <div
                  className={`media media--wide${mediaToneClass} reveal-mask`}
                  style={{ order: pillar.mediaOrder }}
                >
                  <img
                    src={pillar.imageSrc}
                    alt={pillar.imageAlt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <span className="eyebrow" data-reveal="">
                    {pillar.num}
                  </span>
                  <h2 className="h2" data-reveal="">
                    {pillar.title}
                  </h2>
                  <p className="lead" style={{ marginTop: 20 }} data-reveal="">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" data-reveal="">
              Recent Activities
            </span>
            <h2 className="h2" data-reveal="">
              Filter by unit.
            </h2>
          </div>
          <FilterableActivities />
        </div>
      </section>
    </>
  );
}
