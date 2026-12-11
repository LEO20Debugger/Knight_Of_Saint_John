"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { HERO_SLIDES } from "@/data/home";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ArrowIcon, PrevArrowIcon } from "@/components/ui/Icons";

const SLIDE_DURATION = 5500;

export function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [hiddenPaused, setHiddenPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const heroBgRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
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

  // Subtle hero background parallax
  useEffect(() => {
    let ticking = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const update = () => {
      const y = window.scrollY;
      if (heroBgRef.current && y < window.innerHeight * 1.2) {
        heroBgRef.current.style.transform = `translate3d(0,${y * 0.3}px,0)`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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

  const currentSlide = HERO_SLIDES[activeIndex];
  const counterText = `${activeIndex < 9 ? "0" : ""}${activeIndex + 1}`;
  const totalText = `${HERO_SLIDES.length < 10 ? "0" : ""}${HERO_SLIDES.length}`;

  return (
    <section
      className={`hero${isPaused ? " is-paused" : ""}`}
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      style={{ "--slide-duration": `${SLIDE_DURATION}ms` } as CSSProperties}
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
                  style={{ objectPosition: slide.objectPosition }}
                  decoding="async"
                />
              </div>
            );
          })}
        </div>
      </div>
      <div className="hero-grain" aria-hidden="true" />

      <div className="container hero-content">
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
          delay={250}
          lines={[
            [{ text: "Faith." }, { text: "Brotherhood.", italic: true }],
            [{ text: "Charity." }, { text: "Service.", italic: true }],
          ]}
        />

        <div
          className="hero-foot"
          data-reveal=""
          style={{ "--d": "850ms" } as CSSProperties}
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

        <div
          className="hero-slider-bar"
          ref={controlsRef}
          data-reveal="fade"
          style={{ "--d": "1150ms" } as CSSProperties}
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocus={() => setHoverPaused(true)}
          onBlur={(e) => {
            if (!controlsRef.current?.contains(e.relatedTarget as Node | null)) {
              setHoverPaused(false);
            }
          }}
        >
          <div className="hero-slider-info">
            <span className="hero-slider-counter" aria-live="polite">
              <strong>{counterText}</strong> / {totalText}
            </span>
            <span className="hero-slider-caption">{currentSlide.label}</span>
          </div>

          <div className="hero-slider-actions">
            <div className="slideshow-dots" role="tablist" aria-label="Choose a hero image">
              {HERO_SLIDES.map((slide, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={slide.src}
                    className={`slideshow-dot${active ? " is-active" : ""}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={slide.ariaLabel}
                    onClick={() => goTo(idx)}
                  >
                    <span key={active ? `${idx}-${cycleKey}` : idx} />
                  </button>
                );
              })}
            </div>

            <div className="hero-slider-nav">
              <button
                className="hero-slide-btn"
                type="button"
                aria-label="Previous hero image"
                onClick={() => goTo(activeIndex - 1)}
              >
                <PrevArrowIcon />
              </button>
              <button
                className="hero-slide-btn"
                type="button"
                aria-label="Next hero image"
                onClick={() => goTo(activeIndex + 1)}
              >
                <ArrowIcon className="" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        Scroll
      </div>
    </section>
  );
}
