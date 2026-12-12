import Link from "next/link";
import {
  HOME_ACTIVITIES,
  HOME_NEWS_ITEMS,
  MARQUEE_VALUES,
  SHARED_PILLARS,
} from "@/data/home";
import { HeroSlideshow } from "@/components/home/HeroSlideshow";
import { PatronSaintSection } from "@/components/sections/PatronSaintSection";
import { JoinCtaBand } from "@/components/sections/JoinCtaBand";
import {
  ArrowIcon,
  LargeArrowIcon,
  PillarIcon,
} from "@/components/ui/Icons";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <HeroSlideshow />

      {/* VALUES MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_VALUES, ...MARQUEE_VALUES].map((value, idx) => (
            <span className="marquee-item" key={`${value}-${idx}`}>
              {value}
            </span>
          ))}
        </div>
      </div>

      {/* WELCOME */}
      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow" data-reveal="">
              Welcome
            </span>
            <h2 className="h2" data-reveal="">
              Faith must be lived.{" "}
              <span className="italic-accent">Charity must be demonstrated.</span>
            </h2>
            <div className="lead" style={{ marginTop: 28 }} data-reveal="">
              <p>
                Welcome to the joint website of Knights of St. John International,
                Commandery 1016 and Laux 881. Together, these units participate in
                a Catholic fraternal tradition centred on faith, charity, unity,
                discipline, fellowship, and service to the Church and community.
              </p>
              <p>
                Our shared online home introduces our mission, showcases approved
                activities, celebrates service, and helps visitors connect with
                the unit most relevant to them. We believe community is
                strengthened when people serve with purpose.
              </p>
            </div>
            <div style={{ marginTop: 36 }} data-reveal="">
              <Link className="link-arrow" href="/about">
                About our two units <ArrowIcon />
              </Link>
            </div>
          </div>

          <figure style={{ margin: 0 }}>
            <div className="media reveal-mask">
              <img
                src="/images/welcome-mass.webp"
                alt="Catholic worshippers gathered in prayer during Holy Mass in a sunlit sanctuary"
                width={720}
                height={960}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: "center 56%" }}
              />
            </div>
            <figcaption className="media-caption">
              Holy Mass &amp; Catholic fellowship
            </figcaption>
          </figure>
        </div>
      </section>

      {/* SHARED CALLING */}
      <section className="section section--paper">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" data-reveal="">
              Our Shared Calling
            </span>
            <h2 className="h2" data-reveal="">
              Four commitments that unite our work.
            </h2>
          </div>
          <div className="grid grid-4" data-stagger="110">
            {SHARED_PILLARS.map((pillar) => (
              <article className="pillar" key={pillar.num} data-reveal="">
                <span className="pillar-num">{pillar.num}</span>
                <PillarIcon type={pillar.icon} />
                <h3 className="h3">{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TWO UNITS */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow" data-reveal="">
              Two Units. One Shared Purpose.
            </span>
            <h2 className="h2" data-reveal="">
              Distinct identities,{" "}
              <span className="italic-accent">one shared home.</span>
            </h2>
            <p className="lead" data-reveal="">
              Commandery 1016 and Laux 881 maintain their respective identities
              and activities while using this joint website to make information
              more accessible, promote approved initiatives, and provide a clear
              point of contact.
            </p>
          </div>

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
              <span className="eyebrow">Magodo, Lagos</span>
              <h3 className="h2">Commandery 1016</h3>
              <p>
                A community of Catholic men who grow in faith, practise charity,
                strengthen brotherhood, and serve the Church and society with
                integrity and discipline.
              </p>
              <span className="unit-more">
                <i>
                  <ArrowIcon className="" />
                </i>{" "}
                Visit the Commandery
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
              <h3 className="h2">Laux 881</h3>
              <p>
                A distinct unit working alongside Commandery 1016 within the wider
                Knights of St. John International community, with its own mission,
                activities and pathway.
              </p>
              <span className="unit-more">
                <i>
                  <ArrowIcon className="" />
                </i>{" "}
                Visit Laux 881
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="section section--paper">
        <div className="container">
          <div className="section-head section-head--split">
            <div style={{ maxWidth: 640 }}>
              <span className="eyebrow" data-reveal="">
                What We Do
              </span>
              <h2 className="h2" data-reveal="">
                Faith expressed through action.
              </h2>
            </div>
            <Link className="link-arrow" href="/activities" data-reveal="">
              All activities <ArrowIcon />
            </Link>
          </div>

          <div className="activity-list" data-stagger="80">
            {HOME_ACTIVITIES.map((activity) => (
              <Link
                className="activity-row"
                href={activity.href}
                key={activity.num}
                data-reveal=""
              >
                <span className="num">{activity.num}</span>
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
                <LargeArrowIcon />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PATRON SAINT */}
      <PatronSaintSection
        titleId="patron-title"
        links={[
          {
            href: "https://www.newadvent.org/cathen/08486b.htm",
            label: "Learn more about St. John the Baptist",
            external: true,
          },
        ]}
      />

      {/* NEWS */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--split">
            <div style={{ maxWidth: 640 }}>
              <span className="eyebrow" data-reveal="">
                News &amp; Events
              </span>
              <h2 className="h2" data-reveal="">
                Latest from our units.
              </h2>
            </div>
            <Link className="link-arrow" href="/news-events" data-reveal="">
              All news &amp; events <ArrowIcon />
            </Link>
          </div>

          <div className="grid grid-3 news-strip" data-stagger="120">
            {HOME_NEWS_ITEMS.map((item) => {
              const mediaToneClass =
                item.mediaTone === "red"
                  ? " media--red"
                  : item.mediaTone === "gold"
                    ? " media--gold"
                    : "";
              return (
                <article className="card" key={item.title} data-reveal="">
                  <div className={`media${mediaToneClass}`}>
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      width={800}
                      height={533}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="card-body">
                    <div className="card-meta">
                      <span className={`unit-badge ${item.unitBadgeClass}`}>
                        {item.unitLabel}
                      </span>
                      <span className="unit-badge unit-badge--sample">
                        Sample
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <Link className="link-arrow" href="/news-events">
                      Read more <ArrowIcon />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* JOIN CTA */}
      <JoinCtaBand
        eyebrow="Your Faith. Your Calling. Your Community."
        heading={
          <>
            Interested in joining? <em>Start with a conversation.</em>
          </>
        }
        lead="Tell us which unit you'd like to contact and an authorized representative will explain the eligibility criteria, responsibilities and next steps."
        noTopPadding
      />
    </>
  );
}
