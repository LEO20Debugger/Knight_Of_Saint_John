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
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    // Apply stagger delays (reactive per-item timing on mobile so stacked cards don't lag)
    const staggerGroups = document.querySelectorAll<HTMLElement>("[data-stagger]");
    staggerGroups.forEach((group) => {
      const step = parseInt(group.getAttribute("data-stagger") || "90", 10) || 90;
      const items = group.querySelectorAll<HTMLElement>("[data-reveal]");
      const horizontalMobile = isMobile && group.classList.contains("news-strip");
      items.forEach((el, i) => {
        if (isMobile && !horizontalMobile) {
          el.style.setProperty("--d", "0ms");
        } else {
          el.style.setProperty("--d", `${i * (horizontalMobile ? 75 : step)}ms`);
        }
      });
    });

    // Reveal on scroll
    const revealables = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-reveal], .reveal-mask, .media, .step, .split-ready:not(.hero .split-ready)"
      )
    );

    const revealEl = (el: HTMLElement) => {
      el.classList.add("is-in");
      io?.unobserve(el);
      const strip = el.closest(".news-strip");
      if (strip) {
        strip.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((sibling) => {
          sibling.classList.add("is-in");
          io?.unobserve(sibling);
        });
      }
    };

    let io: IntersectionObserver | null = null;
    const onScrollGuard = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;
      if (nearBottom) {
        revealables.forEach((el) => {
          if (!el.classList.contains("is-in")) revealEl(el);
        });
      }
    };

    if ("IntersectionObserver" in window && !reduce) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealEl(entry.target as HTMLElement);
            }
          });
        },
        {
          rootMargin: isMobile ? "0px 0px -10% 0px" : "0px 0px -6% 0px",
          threshold: isMobile ? 0.08 : 0.04,
        }
      );

      // Immediately reveal anything already visible or scrolled past
      revealables.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          el.classList.add("is-in");
        } else {
          io?.observe(el);
        }
      });

      window.addEventListener("scroll", onScrollGuard, { passive: true });
    } else {
      revealables.forEach((el) => el.classList.add("is-in"));
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("scroll", onScrollGuard);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
