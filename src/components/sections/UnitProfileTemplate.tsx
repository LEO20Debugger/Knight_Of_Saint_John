import Link from "next/link";
import { OFFICER_PLACEHOLDERS, type UnitProfile } from "@/data/units";
import { PageHero } from "@/components/sections/PageHero";
import { JoinCtaBand } from "@/components/sections/JoinCtaBand";
import { PendingNote } from "@/components/ui/PendingNote";
import { ArrowIcon } from "@/components/ui/Icons";

export function UnitProfileTemplate({ unit }: { unit: UnitProfile }) {
  const mediaToneClass = unit.mediaTone === "red" ? " media--red" : "";

  return (
    <>
      <PageHero
        eyebrow={unit.eyebrow}
        headingLines={[
          [
            { text: unit.titlePrefix },
            { text: unit.titleEmphasis, italic: true },
          ],
        ]}
        lead={unit.heroLead}
        variant={unit.heroRed ? "red" : "default"}
        emblemSrc={unit.emblemSrc}
        emblemAlt={unit.emblemAlt}
      />

      <section className="section">
        <div className="container split split--top">
          <div>
            <span className="eyebrow" data-reveal="">
              Who We Are
            </span>
            <h2 className="h2" data-reveal="">
              {unit.whoWeAreHeading}
            </h2>
            <div className="lead" style={{ marginTop: 24 }} data-reveal="">
              <p>{unit.whoWeAreBody}</p>
            </div>
            <div style={{ marginTop: 28 }}>
              <PendingNote title={unit.confirmNoteTitle}>
                {unit.confirmNoteText}
              </PendingNote>
            </div>
          </div>

          <figure style={{ margin: 0 }}>
            <div className={`media${mediaToneClass} reveal-mask`}>
              <div className="media-placeholder">
                <div>Approved unit photograph</div>
              </div>
            </div>
            <figcaption className="media-caption">
              <span className={`unit-badge ${unit.badgeClass}`}>
                {unit.badgeLabel}
              </span>{" "}
              Caption to be supplied
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" data-reveal="">
              Our Story
            </span>
            <h2 className="h2" data-reveal="">
              History &amp; heritage
            </h2>
          </div>
          <div className="split split--top">
            <div className="prose" data-reveal="">
              <p>{unit.historyBody}</p>
            </div>
            <PendingNote title="Content needed:">{unit.historyNote}</PendingNote>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" data-reveal="">
              Leadership
            </span>
            <h2 className="h2" data-reveal="">
              Our officers
            </h2>
          </div>
          <div className="grid grid-4" data-stagger="90">
            {OFFICER_PLACEHOLDERS.map((officer, index) => (
              <div key={index} data-reveal="">
                <div className="media media--square">
                  <div className="media-placeholder">
                    <div>Portrait</div>
                  </div>
                </div>
                <p style={{ marginTop: 14 }}>
                  <strong>{officer.name}</strong>
                  <br />
                  <span className="muted">{officer.office}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container split split--top">
          <div>
            <span className="eyebrow" data-reveal="">
              Meetings &amp; Contact
            </span>
            <h2 className="h2" data-reveal="">
              {unit.contactHeading}
            </h2>
          </div>
          <div data-reveal="">
            <dl className="contact-card contact-card--dark">
              <div>
                <dt>Public meeting details</dt>
                <dd className="tbc">To be confirmed for public release</dd>
              </div>
              <div>
                <dt>Official email</dt>
                <dd className="tbc">To be verified</dd>
              </div>
              <div>
                <dt>Telephone / WhatsApp</dt>
                <dd className="tbc">To be verified</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>
                  {unit.locationPending ? (
                    <span className="tbc">{unit.locationText}</span>
                  ) : (
                    unit.locationText
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <span className="eyebrow" data-reveal="">
                Activities &amp; News
              </span>
              <h2 className="h2" data-reveal="">
                {unit.recentHeading}
              </h2>
            </div>
            <Link className="link-arrow" href="/news-events" data-reveal="">
              All news <ArrowIcon />
            </Link>
          </div>
          <div className="grid grid-3" data-stagger="120">
            {unit.recentStories.map((story) => (
              <article className="card" key={story.title} data-reveal="">
                <div className={`media${mediaToneClass}`}>
                  <div className="media-placeholder">
                    <div>{story.placeholder}</div>
                  </div>
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <span className={`unit-badge ${unit.badgeClass}`}>
                      {unit.badgeLabel}
                    </span>
                    <span className="unit-badge unit-badge--sample">Sample</span>
                  </div>
                  <h3>{story.title}</h3>
                  <p>{story.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <JoinCtaBand
        eyebrow="Express Interest"
        heading={unit.ctaHeading}
        lead="An expression of interest is an initial enquiry, not a membership application. An authorized representative will contact you about next steps."
        href={unit.joinHref}
      />
    </>
  );
}
