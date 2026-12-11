import type { CSSProperties } from "react";
import { SplitHeading, type HeadingSegment } from "@/components/ui/SplitHeading";

interface PageHeroProps {
  eyebrow: string;
  headingLines: HeadingSegment[][];
  lead: string;
  variant?: "default" | "red";
}

export function PageHero({
  eyebrow,
  headingLines,
  lead,
  variant = "default",
}: PageHeroProps) {
  return (
    <section
      className={`page-hero${variant === "red" ? " page-hero--red" : ""}`}
    >
      <div className="container">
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
