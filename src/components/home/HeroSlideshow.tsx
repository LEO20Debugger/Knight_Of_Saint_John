"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { HERO_SLIDES } from "@/data/home";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";

const SLIDE_DURATION = 5500;

export function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [hiddenPaused, setHiddenPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
  const touchXRef = useRef(0);
  const remainingRef = useRef(SLIDE_DURATION);
  const startedAtRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  const isPaused = reducedMotion || hoverPaused || hiddenPaused;

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setHiddenPaused(document.hidden);

    const onVisibility = () => setHiddenPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Subtle desktop-only hero parallax (skipped on mobile/touch for smooth scrolling)
  useEffect(() => {
    let ticking = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarseOrCompact = window.matchMedia("(max-width: 1024px), (pointer: coarse)");
    if (reduce) return;

    const update = () => {
      if (heroBgRef.current) {
        if (coarseOrCompact.matches) {
          heroBgRef.current.style.transform = "";
        } else {
          const y = window.scrollY;
          const heroH = heroRef.current?.offsetHeight || window.innerHeight;
          const offset = Math.min(Math.max(0, y) * 0.2, heroH * 0.11);
          heroBgRef.current.style.transform = offset > 0 ? `translate3d(0,${offset}px,0)` : "";
        }
      }
      ticking = false;
    };

    const onScrollOrResize = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  // Quietly warm secondary hero slides after initial paint so Slide 1 gets full priority
  useEffect(() => {
    const timer = window.setTimeout(() => {
      HERO_SLIDES.slice(1).forEach((slide) => {
        const pre = new window.Image();
        pre.decoding = "async";
        pre.src = slide.src;
      });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const goTo = useCallback((next: number) => {
    setActiveIndex((next + HERO_SLIDES.length) % HERO_SLIDES.length);
    setCycleKey((k) => k + 1);
    remainingRef.current = SLIDE_DURATION;
    startedAtRef.current = 0;
  }, []);

  // Manage pause/resume countdown cleanly
  useEffect(() => {
    const clearTimer = () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (startedAtRef.current) {
        remainingRef.current = Math.max(
          100,
          remainingRef.current - (Date.now() - startedAtRef.current)
        );
        startedAtRef.current = 0;
      }
    };

    if (isPaused) {
      clearTimer();
      return;
    }

    startedAtRef.current = Date.now();
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      startedAtRef.current = 0;
      remainingRef.current = SLIDE_DURATION;
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      setCycleKey((k) => k + 1);
    }, remainingRef.current);

    return clearTimer;
  }, [isPaused, activeIndex, cycleKey]);

  return (
    <section
      ref={heroRef}
      className={`hero${isPaused ? " is-paused" : ""}`}
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goTo(activeIndex - 1);
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          goTo(activeIndex + 1);
        }
      }}
      onTouchStart={(e) => {
        if (e.touches.length === 1) touchXRef.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (!touchXRef.current || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchXRef.current;
        touchXRef.current = 0;
        if (Math.abs(dx) > 40) goTo(activeIndex + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="hero-bg" ref={heroBgRef} aria-hidden="true">
        <div className="hero-slides">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <div
                key={slide.src}
                className={`hero-slide${active ? " is-active" : ""}`}
                aria-hidden={!active}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={1600}
                  height={1067}
                  style={{ objectPosition: slide.objectPosition }}
                  loading={idx === 0 ? "eager" : "lazy"}
                  fetchPriority={idx === 0 ? "high" : "low"}
                  decoding="async"
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="container hero-content">
        <div className="hero-panel">
          <div
            className="hero-meta"
            data-reveal="fade"
            style={{ "--d": "100ms" } as CSSProperties}
          >
            <span>Knights of St. John International</span>
            <span>Magodo, Lagos</span>
          </div>

          <SplitHeading
            id="hero-title"
            delay={140}
            lines={[
              [{ text: "Faith." }, { text: "Brotherhood.", italic: true }],
              [{ text: "Charity." }, { text: "Service.", italic: true }],
            ]}
          />

          <div
            className="hero-foot"
            data-reveal=""
            style={{ "--d": "420ms" } as CSSProperties}
          >
            <div className="btn-row">
              <Link className="btn btn--light btn--ghost" href="/commandery-1016">
                Discover Commandery 1016
              </Link>
              <Link className="btn btn--light btn--ghost" href="/laux-881">
                Discover Laux 881
              </Link>
            </div>
          </div>
        </div>
      </div>

      <button
        className="hero-slide-btn hero-slide-btn--prev"
        type="button"
        aria-label="Previous hero image"
        onClick={() => goTo(activeIndex - 1)}
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocus={() => setHoverPaused(true)}
        onBlur={() => setHoverPaused(false)}
      >
        <ChevronLeftIcon />
      </button>
      <button
        className="hero-slide-btn hero-slide-btn--next"
        type="button"
        aria-label="Next hero image"
        onClick={() => goTo(activeIndex + 1)}
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocus={() => setHoverPaused(true)}
        onBlur={() => setHoverPaused(false)}
      >
        <ChevronRightIcon />
      </button>

      <div
        className="hero-dots"
        ref={dotsRef}
        role="tablist"
        aria-label="Choose a hero image"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocus={() => setHoverPaused(true)}
        onBlur={(e) => {
          if (!dotsRef.current?.contains(e.relatedTarget as Node | null)) {
            setHoverPaused(false);
          }
        }}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={slide.src}
              className={`hero-dot${active ? " is-active" : ""}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={slide.ariaLabel}
              onClick={() => goTo(idx)}
            >
              <span />
            </button>
          );
        })}
      </div>
    </section>
  );
}
