import type { Metadata } from "next";
import { UPCOMING_EVENTS } from "@/data/content";
import { PageHero } from "@/components/sections/PageHero";
import { FilterableNews } from "@/components/sections/FilterableNews";
import { PendingNote } from "@/components/ui/PendingNote";

export const metadata: Metadata = {
  title: "News and Events | Commandery 1016 & Laux 881",
  description:
    "Official news, upcoming events, outreach reports and formation from Commandery 1016 and Laux 881.",
  openGraph: {
    title: "News and Events | Commandery 1016 & Laux 881",
    description:
      "Official news, upcoming events, outreach reports and formation from Commandery 1016 and Laux 881.",
    type: "website",
  },
};

export default function NewsEventsPage() {
  return (
    <>
      <PageHero
        eyebrow="News & Events"
        headingLines={[
          [{ text: "News" }, { text: "& events.", italic: true }],
        ]}
        lead="Official updates, approved event dates, outreach reports, formation and member achievements from Commandery 1016, Laux 881, or both."
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" data-reveal="">
              Upcoming
            </span>
            <h2 className="h2" data-reveal="">
              Dates for your diary
            </h2>
          </div>

          <div
            className="activity-list"
            data-stagger="80"
            style={{ marginBottom: "clamp(70px,9vw,120px)" }}
          >
            {UPCOMING_EVENTS.map((event) => (
              <div className="activity-row" key={event.title} data-reveal="">
                <span className="num">—</span>
                <h3>{event.title}</h3>
                <p>
                  <span className={`unit-badge ${event.badgeClass}`}>
                    {event.badgeLabel}
                  </span>{" "}
                  &nbsp;{event.note}
                </p>
                <span />
              </div>
            ))}
          </div>

          <div className="section-head">
            <span className="eyebrow" data-reveal="">
              Latest
            </span>
            <h2 className="h2" data-reveal="">
              News &amp; stories
            </h2>
          </div>

          <FilterableNews />

          <div style={{ marginTop: 48 }}>
            <PendingNote title="Publishing rule:">
              do not publish private meetings, confidential proceedings,
              restricted ceremonies, membership records or sensitive information
              without authorization.
            </PendingNote>
          </div>
        </div>
      </section>
    </>
  );
}
