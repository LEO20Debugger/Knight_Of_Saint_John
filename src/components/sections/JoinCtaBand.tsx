import React from "react";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/Icons";

interface JoinCtaBandProps {
  eyebrow: string;
  heading: React.ReactNode;
  lead: string;
  href?: string;
  buttonLabel?: string;
  noTopPadding?: boolean;
}

export function JoinCtaBand({
  eyebrow,
  heading,
  lead,
  href = "/join",
  buttonLabel = "Express Interest",
  noTopPadding = false,
}: JoinCtaBandProps) {
  return (
    <section
      className="section section--tight"
      style={noTopPadding ? { paddingTop: 0 } : undefined}
    >
      <div className="container">
        <div className="cta-band" data-reveal="scale">
          <img
            className="cta-band-bg"
            src="/images/cta-fellowship.webp"
            alt=""
            aria-hidden="true"
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
          />
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="h2">{heading}</h2>
            <p className="lead">{lead}</p>
          </div>
          <Link className="btn btn--gold" href={href}>
            {buttonLabel} <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
