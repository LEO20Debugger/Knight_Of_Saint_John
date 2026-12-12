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
    const mobileMq = window.matchMedia("(max-width: 768px)");

    // Apply stagger delays (reactive per-item timing on mobile so stacked cards don't lag)
    const staggerGroups = Array.from(
      document.querySelectorAll<HTMLElement>("[data-stagger]")
    );
    const applyStagger = () => {
      const isMobile = mobileMq.matches;
      staggerGroups.forEach((group) => {
        const rawStep = parseInt(group.getAttribute("data-stagger") || "70", 10) || 70;
        const step = Math.min(rawStep, 75);
        const items = group.querySelectorAll<HTMLElement>("[data-reveal]");
        const horizontalMobile = isMobile && group.classList.contains("news-strip");
        items.forEach((el, i) => {
          if (isMobile && !horizontalMobile) {
            el.style.setProperty("--d", "0ms");
          } else {
            el.style.setProperty("--d", `${Math.min(i, 4) * (horizontalMobile ? 55 : step)}ms`);
          }
        });
      });
    };
    applyStagger();

    // Reveal on scroll (via IntersectionObserver — zero per-scroll DOM layout reads) and on zoom/resize
    const revealables = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-reveal], .reveal-mask, .media, .step, .split-ready:not(.hero .split-ready)"
      )
    );

    let io: IntersectionObserver | null = null;
    let resizeRafId: number | null = null;
    let bottomRafId: number | null = null;

    const revealEl = (el: HTMLElement) => {
      if (el.classList.contains("is-in")) return;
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

    const revealVisible = () => {
      const vh = window.innerHeight;
      const nearBottom = vh + window.scrollY >= document.documentElement.scrollHeight - 100;
      revealables.forEach((el) => {
        if (el.classList.contains("is-in")) return;
        if (nearBottom) {
          revealEl(el);
          return;
        }
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.98) {
          revealEl(el);
        }
      });
    };

    // Lightweight scroll-end guard (no per-element getBoundingClientRect while scrolling)
    const onScrollBottomGuard = () => {
      if (bottomRafId !== null) return;
      bottomRafId = requestAnimationFrame(() => {
        bottomRafId = null;
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
          revealables.forEach((el) => {
            if (!el.classList.contains("is-in")) revealEl(el);
          });
        }
      });
    };

    const onResize = () => {
      if (resizeRafId !== null) return;
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        applyStagger();
        revealVisible();
      });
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
          rootMargin: "0px 0px 60px 0px",
          threshold: 0.01,
        }
      );

      // Immediately reveal anything already visible or scrolled past, observe the rest
      const vh = window.innerHeight;
      revealables.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.98) {
          revealEl(el);
        } else {
          io?.observe(el);
        }
      });

      window.addEventListener("scroll", onScrollBottomGuard, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      window.visualViewport?.addEventListener("resize", onResize, { passive: true });
    } else {
      revealables.forEach((el) => el.classList.add("is-in"));
    }

    return () => {
      cancelAnimationFrame(rafId);
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      if (bottomRafId !== null) cancelAnimationFrame(bottomRafId);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("scroll", onScrollBottomGuard);
      window.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
