import type { Metadata } from "next";
import { MISSION_VALUES } from "@/data/content";
import { PageHero } from "@/components/sections/PageHero";
import { JoinCtaBand } from "@/components/sections/JoinCtaBand";
import { PendingNote } from "@/components/ui/PendingNote";

export const metadata: Metadata = {
  title: "Mission & Values | Commandery 1016 & Laux 881",
  description:
    "The shared values of Commandery 1016 and Laux 881: faith, charity, unity, discipline, service and integrity.",
  openGraph: {
    title: "Mission & Values | Commandery 1016 & Laux 881",
    description:
      "The shared values of Commandery 1016 and Laux 881: faith, charity, unity, discipline, service and integrity.",
    type: "website",
  },
};

export default function MissionValuesPage() {
  return (
    <>
      <PageHero
        eyebrow="Mission & Values"
        headingLines={[
          [{ text: "The values" }, { text: "that guide us.", italic: true }],
        ]}
        lead="Six shared values shape how members of both units live, serve and lead."
      />

      <section className="section">
        <div className="container">
          <ul className="values-list" data-stagger="90">
            {MISSION_VALUES.map((item) => (
              <li key={item.title} data-reveal="">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: 48 }}>
            <PendingNote title="For review:">
              authorized representatives of both units should confirm this wording
              and that it does not imply every activity or governance process is
              identical.
            </PendingNote>
          </div>
        </div>
      </section>

      <JoinCtaBand
        eyebrow="Express Interest"
        heading={
          <>
            Share these values? <em>Let’s talk.</em>
          </>
        }
        lead="An expression of interest is an initial enquiry, not a membership application. An authorized representative will contact you about next steps."
      />
    </>
  );
}
