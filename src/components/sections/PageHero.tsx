import type { CSSProperties } from "react";
import { SplitHeading, type HeadingSegment } from "@/components/ui/SplitHeading";

interface PageHeroProps {
  eyebrow: string;
  headingLines: HeadingSegment[][];
  lead: string;
  variant?: "default" | "red";
  emblemSrc?: string;
  emblemAlt?: string;
}

export function PageHero({
  eyebrow,
  headingLines,
  lead,
  variant = "default",
  emblemSrc,
  emblemAlt,
}: PageHeroProps) {
  return (
    <section
      className={`page-hero${variant === "red" ? " page-hero--red" : ""}`}
    >
      <div className="container">
        {emblemSrc && (
          <div
            className="page-hero-emblem"
            data-reveal="scale"
            style={{ "--d": "60ms" } as CSSProperties}
          >
            <img
              src={emblemSrc}
              alt={emblemAlt || ""}
              width={72}
              height={72}
              decoding="async"
            />
          </div>
        )}
        <span
          className="eyebrow"
          data-reveal="fade"
          style={{ "--d": "100ms" } as CSSProperties}
        >
          {eyebrow}
        </span>
        <SplitHeading lines={headingLines} delay={150} />
        <p
          className="lead"
          data-reveal=""
          style={{ "--d": "600ms" } as CSSProperties}
        >
          {lead}
        </p>
      </div>
    </section>
  );
}
