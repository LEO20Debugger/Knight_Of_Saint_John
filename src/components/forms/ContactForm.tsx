"use client";

import { useState, type FormEvent } from "react";
import { ArrowIcon, CheckIcon } from "@/components/ui/Icons";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="form-success is-shown" id="contact-success" role="status">
        <div className="tick">
          <CheckIcon />
        </div>
        <h3 className="h3">Thank you — your message has been received.</h3>
      </div>
    );
  }

  return (
    <form id="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="cn">
            Full name <span className="req">*</span>
          </label>
          <input id="cn" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="ce">
            Email <span className="req">*</span>
          </label>
          <input id="ce" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="field full">
          <label htmlFor="cu">Regarding</label>
          <select id="cu" name="unit">
            <option>General enquiry</option>
            <option>Commandery 1016</option>
            <option>Laux 881</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="cm">
            Message <span className="req">*</span>
          </label>
          <textarea id="cm" name="message" required />
        </div>
        <div className="full">
          <button className="btn" type="submit">
            Send message <ArrowIcon />
          </button>
        </div>
      </div>
    </form>
  );
}
