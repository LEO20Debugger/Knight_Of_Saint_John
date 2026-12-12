import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { MemberLoginForm } from "@/components/forms/MemberLoginForm";
import { ArrowIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Member Login | Commandery 1016 & Laux 881",
  description:
    "Sign in to the members area for Knights of St. John International, Commandery 1016 and Laux 881.",
  openGraph: {
    title: "Member Login | Commandery 1016 & Laux 881",
    description:
      "Sign in to the members area for Knights of St. John International, Commandery 1016 and Laux 881.",
    type: "website",
  },
};

export default function LoginPage() {
  return (
    <>
      <PageHero
        eyebrow="Members Area"
        headingLines={[
          [{ text: "Member" }, { text: "sign in.", italic: true }],
        ]}
        lead="Access unit notices, circulars, schedules, and member resources for Knights of St. John International — Commandery 1016 and Laux 881."
        bgImageSrc="/images/login-hero.webp"
        bgImagePosition="78% 48%"
      />

      <section className="section">
        <div className="container split split--top">
          <div className="sticky">
            <div className="login-emblems" data-reveal="fade">
              <img
                src="/images/logo.webp"
                alt="Commandery 1016 emblem"
                width={52}
                height={52}
                decoding="async"
              />
              <img
                src="/images/laux-logo.webp"
                alt="Laux 881 emblem"
                width={52}
                height={52}
                decoding="async"
              />
            </div>

            <span className="eyebrow" data-reveal="">
              Authorized Access
            </span>
            <h2 className="h2" data-reveal="">
              One doorway for both units.
            </h2>
            <p className="lead" style={{ marginTop: 22 }} data-reveal="">
              Select your unit and sign in with your registered email address
              and password. Accounts are issued and managed by authorized
              officers of Commandery 1016 and Laux 881.
            </p>
            <p
              className="muted"
              style={{ marginTop: 18, fontSize: 14.5 }}
              data-reveal=""
            >
              Having trouble accessing your account or need your details updated?{" "}
              <Link href="/contact" style={{ textDecoration: "underline" }}>
                Contact your unit administrator
              </Link>
              .
            </p>

            <div className="login-unit-links" data-reveal="">
              <Link className="link-arrow" href="/commandery-1016">
                Commandery 1016 profile <ArrowIcon />
              </Link>
              <Link className="link-arrow" href="/laux-881">
                Laux 881 profile <ArrowIcon />
              </Link>
            </div>
          </div>

          <div className="form-card" data-reveal="">
            <Suspense fallback={<div className="muted">Loading sign-in…</div>}>
              <MemberLoginForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
