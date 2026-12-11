import Link from "next/link";
import { ArrowIcon } from "@/components/ui/Icons";

interface PatronSaintSectionProps {
  id?: string;
  titleId: string;
  ctaHref: string;
  ctaLabel: string;
}

export function PatronSaintSection({
  id,
  titleId,
  ctaHref,
  ctaLabel,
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
              src="/images/st-john-the-baptist.jpg"
              alt="Statue of St. John the Baptist holding a reed cross with a lamb at his feet"
              width={187}
              height={418}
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
            <Link className="link-arrow" href={ctaHref}>
              {ctaLabel} <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
