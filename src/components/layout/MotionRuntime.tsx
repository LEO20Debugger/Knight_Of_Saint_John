"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function MotionRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    const doc = document.documentElement;
    doc.classList.add("js");

    const markLoaded = () => doc.classList.add("is-loaded");
    const rafId = requestAnimationFrame(markLoaded);
    const safetyTimer = window.setTimeout(markLoaded, 1200);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Apply stagger delays
    const staggerGroups = document.querySelectorAll<HTMLElement>("[data-stagger]");
    staggerGroups.forEach((group) => {
      const step = parseInt(group.getAttribute("data-stagger") || "90", 10) || 90;
      const items = group.querySelectorAll<HTMLElement>("[data-reveal]");
      items.forEach((el, i) => {
        el.style.setProperty("--d", `${i * step}ms`);
      });
    });

    // Reveal on scroll
    const revealables = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-reveal], .reveal-mask, .media, .step, .split-ready:not(.hero .split-ready)"
      )
    );

    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window && !reduce) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              io?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );

      revealables.forEach((el) => io?.observe(el));
    } else {
      revealables.forEach((el) => el.classList.add("is-in"));
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
