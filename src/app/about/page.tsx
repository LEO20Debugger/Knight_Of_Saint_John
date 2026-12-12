import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "About Commandery 1016 & Laux 881 | Knights of St. John International",
  description:
    "Learn about Commandery 1016 and Laux 881 — two units of Knights of St. John International sharing one joint website in Magodo, Lagos.",
  openGraph: {
    title: "About Commandery 1016 & Laux 881 | Knights of St. John International",
    description:
      "Learn about Commandery 1016 and Laux 881 — two units of Knights of St. John International sharing one joint website in Magodo, Lagos.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        headingLines={[
          [{ text: "Two units." }, { text: "One shared purpose.", italic: true }],
        ]}
        lead="Commandery 1016 and Laux 881 maintain their respective identities and activities while sharing one online home that makes information accessible and guides visitors to the right unit."
      />

      <section className="section">
        <div className="container">
          <div className="units" data-stagger="150">
            <Link
              className="unit-panel unit-panel--1016"
              href="/commandery-1016"
              data-reveal="scale"
            >
              <span className="unit-number" aria-hidden="true">
                1016
              </span>
              <span className="unit-emblem">
                <img
                  src="/images/logo.webp"
                  alt="Knights of St. John International emblem"
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="eyebrow">Magodo, Lagos, Nigeria</span>
              <h2 className="h2">Commandery 1016</h2>
              <p>
                Seeks to nurture a community of Catholic men who grow in faith,
                practise charity, strengthen brotherhood, and serve the Church and
                society with integrity and discipline.
              </p>
              <span className="unit-more">
                <i>
                  <ArrowIcon className="" />
                </i>{" "}
                Commandery profile
              </span>
            </Link>

            <Link
              className="unit-panel unit-panel--881"
              href="/laux-881"
              data-reveal="scale"
            >
              <span className="unit-number" aria-hidden="true">
                881
              </span>
              <span className="unit-emblem">
                <img
                  src="/images/laux-logo.webp"
                  alt="Laux 881 Ladies' Auxiliary emblem"
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="eyebrow">Knights of St. John International</span>
              <h2 className="h2">Laux 881</h2>
              <p>
                A distinct unit working alongside Commandery 1016 within the wider
                Knights of St. John International community.
              </p>
              <span className="unit-more">
                <i>
                  <ArrowIcon className="" />
                </i>{" "}
                Laux 881 profile
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container grid grid-2" data-stagger="150">
          <article className="pillar" data-reveal="">
            <span className="pillar-num">Our Shared Vision</span>
            <h2 className="h3">A welcoming, informative joint presence.</h2>
            <p style={{ marginTop: 14 }}>
              To maintain a welcoming and informative joint online presence that
              reflects Catholic faith, charity, unity, fellowship, and service,
              while honouring the distinct identity and work of each unit.
            </p>
          </article>

          <article className="pillar" data-reveal="">
            <span className="pillar-num">Our Shared Mission</span>
            <h2 className="h3">Communicate, support, connect, guide.</h2>
            <p style={{ marginTop: 14 }}>
              To communicate the purpose and activities of Commandery 1016 and
              Laux 881, support charitable and faith-centred initiatives,
              strengthen community connections, and guide interested visitors to
              the appropriate unit.
            </p>
          </article>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container grid grid-3" data-stagger="100">
          <Link className="contact-card" href="/the-order" data-reveal="">
            <span className="eyebrow" style={{ margin: 0 }}>
              Learn
            </span>
            <h3 className="h3">The Order</h3>
            <p className="muted">A Catholic brotherhood rooted in tradition.</p>
            <span className="link-arrow">
              Read more <ArrowIcon />
            </span>
          </Link>

          <Link className="contact-card" href="/mission-values" data-reveal="">
            <span className="eyebrow" style={{ margin: 0 }}>
              Believe
            </span>
            <h3 className="h3">Mission &amp; Values</h3>
            <p className="muted">
              Faith, charity, unity, discipline, service, integrity.
            </p>
            <span className="link-arrow">
              Read more <ArrowIcon />
            </span>
          </Link>

          <Link className="contact-card" href="/activities" data-reveal="">
            <span className="eyebrow" style={{ margin: 0 }}>
              Serve
            </span>
            <h3 className="h3">Activities</h3>
            <p className="muted">How each unit puts faith into action.</p>
            <span className="link-arrow">
              Read more <ArrowIcon />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
