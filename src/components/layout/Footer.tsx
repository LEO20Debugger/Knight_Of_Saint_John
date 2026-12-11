"use client";

import Link from "next/link";
import { FOOTER_COLUMNS } from "@/data/navigation";
import { Brand } from "./Brand";

export function Footer() {
  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-motto" data-reveal="">
          Faith in Action. <em>Charity in Service.</em> Unity in Brotherhood.
        </p>

        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>
              The joint website of Knights of St. John International, Commandery
              1016 and Laux 881 — Magodo, Lagos, Nigeria.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4>{col.heading}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p className="footer-disclaimer">
            &copy; Knights of St. John 2026 &middot; Commandery 1016 &amp; Laux
            881, Magodo, Lagos. All rights reserved.
          </p>
          <button className="to-top" type="button" onClick={scrollToTop}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
