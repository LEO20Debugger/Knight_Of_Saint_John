import Link from "next/link";
import { ArrowIcon } from "@/components/ui/Icons";

interface PatronLink {
  href: string;
  label: string;
  external?: boolean;
}

interface PatronSaintSectionProps {
  id?: string;
  titleId: string;
  links: PatronLink[];
}

export function PatronSaintSection({
  id,
  titleId,
  links,
}: PatronSaintSectionProps) {
  return (
    <section
      className="section section--navy"
      id={id}
      aria-labelledby={titleId}
    >
      <div className="container">
        <div className="patron-layout">
          <figure className="patron-media" data-reveal="scale">
            <img
              src="/images/st-john-the-baptist.webp"
              alt="Statue of St. John the Baptist holding a reed cross with a lamb at his feet"
              width={520}
              height={1143}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="patron-body" data-reveal="">
            <p className="patron-kicker">Our Patron Saint</p>
            <hr className="patron-rule" />
            <h2 className="patron-name" id={titleId}>
              St. John the Baptist
            </h2>
            <p className="patron-text">
              Through the intercession of our patron saint, may our lives and
              actions be the voice of one calling out into the desert, preparing
              the way for the Lord. That we may humbly decrease, so that He may
              increase in our world.
            </p>
            <blockquote className="patron-quote">
              &ldquo;He must increase; I must decrease.&rdquo;{" "}
              <cite>&mdash; John 3:30</cite>
            </blockquote>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "18px 32px", alignItems: "center" }}>
              {links.map((item) =>
                item.external ? (
                  <a
                    key={item.href}
                    className="link-arrow"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.label} <ArrowIcon />
                  </a>
                ) : (
                  <Link key={item.href} className="link-arrow" href={item.href}>
                    {item.label} <ArrowIcon />
                  </Link>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
