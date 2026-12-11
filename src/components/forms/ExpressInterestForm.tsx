"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowIcon, CheckIcon } from "@/components/ui/Icons";
import { PendingNote } from "@/components/ui/PendingNote";

type UnitChoice = "" | "1016" | "881" | "guide";

export function ExpressInterestForm() {
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);

  const [unit, setUnit] = useState<UnitChoice>("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [parish, setParish] = useState("");
  const [area, setArea] = useState("");
  const [contactMethod, setContactMethod] = useState("");
  const [heard, setHeard] = useState("");
  const [info, setInfo] = useState("");
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [reference, setReference] = useState<string | null>(null);

  useEffect(() => {
    const pre = searchParams.get("unit");
    if (pre === "1016" || pre === "881" || pre === "guide") {
      setUnit(pre);
    }
  }, [searchParams]);

  const clearError = (key: string) => {
    setErrors((prev) => (prev[key] ? { ...prev, [key]: false } : prev));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Honeypot check (spam protection)
    if (website.trim() !== "") return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nextErrors: Record<string, boolean> = {
      unit: !unit,
      firstName: firstName.trim() === "",
      lastName: lastName.trim() === "",
      email: !emailRegex.test(email.trim()),
      phone: phone.trim() === "",
      parish: parish.trim() === "",
      area: area.trim() === "",
      contactMethod: contactMethod === "",
      consent: !consent,
    };

    setErrors(nextErrors);

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      requestAnimationFrame(() => {
        const first = formRef.current?.querySelector(".has-error");
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        first?.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "center",
        });
      });
      return;
    }

    // PROTOTYPE ONLY: no data is sent anywhere yet.
    // Wire this to a Next.js API Route Handler (routing per unit, acknowledgement email, audit trail) before launch.
    const prefix = unit === "1016" ? "C1016" : unit === "881" ? "L881" : "JW";
    const refCode = `${prefix}-${new Date().getFullYear()}-${Math.random()
      .toString(36)
      .slice(2, 7)
      .toUpperCase()}`;
    setReference(refCode);
  };

  if (reference) {
    return (
      <div className="form-success is-shown" role="status">
        <div className="tick">
          <CheckIcon />
        </div>
        <h3 className="h3">Thank you — your enquiry has been received.</h3>
        <div className="ref">{reference}</div>
        <p className="muted">
          An authorized representative of the selected unit will be in touch.
          This acknowledgement does not imply membership approval.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} id="eoi-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className={`field full${errors.unit ? " has-error" : ""}`}>
          <fieldset>
            <legend>
              Which unit would you like to contact? <span className="req">*</span>
            </legend>
            <div className="unit-choice">
              <div>
                <input
                  type="radio"
                  id="u1016"
                  name="unit"
                  value="1016"
                  checked={unit === "1016"}
                  onChange={() => {
                    setUnit("1016");
                    clearError("unit");
                  }}
                  required
                />
                <label htmlFor="u1016">
                  <strong>Commandery 1016</strong>
                  <span>Enquiries about the Commandery and its membership pathway</span>
                </label>
              </div>
              <div>
                <input
                  type="radio"
                  id="u881"
                  name="unit"
                  value="881"
                  checked={unit === "881"}
                  onChange={() => {
                    setUnit("881");
                    clearError("unit");
                  }}
                />
                <label htmlFor="u881">
                  <strong>Laux 881</strong>
                  <span>Enquiries about Laux 881 and its membership pathway</span>
                </label>
              </div>
              <div>
                <input
                  type="radio"
                  id="uguide"
                  name="unit"
                  value="guide"
                  checked={unit === "guide"}
                  onChange={() => {
                    setUnit("guide");
                    clearError("unit");
                  }}
                />
                <label htmlFor="uguide">
                  <strong>Please guide me</strong>
                  <span>We’ll route you to an authorized representative</span>
                </label>
              </div>
            </div>
          </fieldset>
          <p className="error">Please choose a unit.</p>
        </div>

        {/* Unit-specific fields: fill in once each unit confirms its approved eligibility fields */}
        <div className={`full unit-specific${unit === "1016" ? " is-shown" : ""}`}>
          <div>
            <PendingNote title="Commandery 1016:" reveal={false}>
              unit-specific guidance and eligibility fields appear here once approved.
            </PendingNote>
          </div>
        </div>
        <div className={`full unit-specific${unit === "881" ? " is-shown" : ""}`}>
          <div>
            <PendingNote title="Laux 881:" reveal={false}>
              unit-specific guidance and eligibility fields appear here once approved.
            </PendingNote>
          </div>
        </div>

        <div className={`field${errors.firstName ? " has-error" : ""}`}>
          <label htmlFor="fn">
            First name <span className="req">*</span>
          </label>
          <input
            id="fn"
            name="first_name"
            autoComplete="given-name"
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
              clearError("firstName");
            }}
            required
          />
          <p className="error">Please enter your first name.</p>
        </div>

        <div className={`field${errors.lastName ? " has-error" : ""}`}>
          <label htmlFor="ln">
            Last name <span className="req">*</span>
          </label>
          <input
            id="ln"
            name="last_name"
            autoComplete="family-name"
            value={lastName}
            onChange={(e) => {
              setLastName(e.target.value);
              clearError("lastName");
            }}
            required
          />
          <p className="error">Please enter your last name.</p>
        </div>

        <div className={`field${errors.email ? " has-error" : ""}`}>
          <label htmlFor="em">
            Email address <span className="req">*</span>
          </label>
          <input
            id="em"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError("email");
            }}
            required
          />
          <p className="error">Please enter a valid email.</p>
        </div>

        <div className={`field${errors.phone ? " has-error" : ""}`}>
          <label htmlFor="ph">
            Telephone / WhatsApp <span className="req">*</span>
          </label>
          <input
            id="ph"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearError("phone");
            }}
            required
          />
          <p className="error">Please enter a phone number.</p>
        </div>

        <div className={`field${errors.parish ? " has-error" : ""}`}>
          <label htmlFor="pa">
            Parish or Catholic church <span className="req">*</span>
          </label>
          <input
            id="pa"
            name="parish"
            value={parish}
            onChange={(e) => {
              setParish(e.target.value);
              clearError("parish");
            }}
            required
          />
          <p className="error">Please enter your parish or church.</p>
        </div>

        <div className={`field${errors.area ? " has-error" : ""}`}>
          <label htmlFor="ar">
            Area of residence <span className="req">*</span>
          </label>
          <input
            id="ar"
            name="area"
            autoComplete="address-level2"
            value={area}
            onChange={(e) => {
              setArea(e.target.value);
              clearError("area");
            }}
            required
          />
          <p className="error">Please enter your area.</p>
        </div>

        <div className={`field${errors.contactMethod ? " has-error" : ""}`}>
          <label htmlFor="pc">
            Preferred contact method <span className="req">*</span>
          </label>
          <select
            id="pc"
            name="contact_method"
            value={contactMethod}
            onChange={(e) => {
              setContactMethod(e.target.value);
              clearError("contactMethod");
            }}
            required
          >
            <option value="">Select…</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Phone call">Phone call</option>
            <option value="Email">Email</option>
          </select>
          <p className="error">Please choose a contact method.</p>
        </div>

        <div className="field">
          <label htmlFor="hh">How did you hear about us?</label>
          <select
            id="hh"
            name="heard"
            value={heard}
            onChange={(e) => setHeard(e.target.value)}
          >
            <option value="">Select…</option>
            <option value="Existing member">Existing member</option>
            <option value="Parish / church">Parish / church</option>
            <option value="Website / social media">Website / social media</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="field full">
          <label htmlFor="ai">
            Additional information{" "}
            <span className="muted" style={{ fontWeight: 400 }}>
              (optional)
            </span>
          </label>
          <textarea
            id="ai"
            name="info"
            value={info}
            onChange={(e) => setInfo(e.target.value)}
          />
        </div>

        <div className="hp-field" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className={`field full${errors.consent ? " has-error" : ""}`}>
          <label className="consent">
            <input
              type="checkbox"
              name="consent"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                clearError("consent");
              }}
              required
            />
            <span>
              I consent to the relevant unit or an authorized joint-website
              administrator using the information provided to respond to my
              enquiry and contact me about next steps, in accordance with the
              website’s{" "}
              <Link href="/privacy" style={{ textDecoration: "underline" }}>
                privacy notice
              </Link>
              .
            </span>
          </label>
          <p className="error">Please confirm your consent.</p>
        </div>

        <div className="full">
          <button className="btn" type="submit">
            Send my enquiry <ArrowIcon />
          </button>
        </div>
      </div>
    </form>
  );
}
