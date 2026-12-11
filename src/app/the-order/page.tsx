import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PatronSaintSection } from "@/components/sections/PatronSaintSection";

export const metadata: Metadata = {
  title: "The Order | Knights of St. John International",
  description:
    "Knights of St. John International is a Catholic fraternal organization whose members live out their faith through charity, unity, discipline and service.",
  openGraph: {
    title: "The Order | Knights of St. John International",
    description:
      "Knights of St. John International is a Catholic fraternal organization whose members live out their faith through charity, unity, discipline and service.",
    type: "website",
  },
};

export default function TheOrderPage() {
  return (
    <>
      <PageHero
        eyebrow="The Order"
        headingLines={[
          [
            { text: "A Catholic brotherhood" },
            { text: "rooted in tradition.", italic: true },
          ],
        ]}
        lead="Knights of St. John International is a Catholic fraternal organization whose members seek to live out their Christian faith through charity, unity, discipline, and service to the Church and society."
      />

      <section className="section">
        <div className="container split">
          <div className="media media--wide reveal-mask">
            <div className="media-placeholder">
              <div>Approved image of the Order</div>
            </div>
          </div>
          <div>
            <span className="eyebrow" data-reveal="">
              Our Tradition
            </span>
            <h2 className="h2" data-reveal="">
              Examples of Christian living.
            </h2>
            <div className="lead" style={{ marginTop: 24 }} data-reveal="">
              <p>
                Its traditions and activities reflect a commitment to Catholic
                spirituality, charitable action, fellowship, and disciplined
                service. Members are encouraged to be examples of Christian living
                and to uphold the values associated with the Order.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PatronSaintSection
        id="patron"
        titleId="order-patron-title"
        links={[
          {
            href: "https://www.newadvent.org/cathen/08486b.htm",
            label: "Learn more about St. John the Baptist",
            external: true,
          },
          {
            href: "/mission-values",
            label: "Our Mission & Values",
          },
        ]}
      />
    </>
  );
}
