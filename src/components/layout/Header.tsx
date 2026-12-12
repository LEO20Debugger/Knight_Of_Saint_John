"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, type NavItem } from "@/data/navigation";
import { Brand } from "./Brand";
import { ArrowIcon, ChevronDownIcon } from "@/components/ui/Icons";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const lastYRef = useRef(0);
  const menuOpenRef = useRef(false);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
    document.documentElement.classList.toggle("menu-open", menuOpen);
    return () => {
      document.documentElement.classList.remove("menu-open");
    };
  }, [menuOpen]);

  // Close mobile menu and blur active dropdown link on route change
  useEffect(() => {
    setMenuOpen(false);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [pathname]);

  // Escape or crossing back to desktop width closes mobile menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const desktopMq = window.matchMedia("(min-width: 1101px)");
    const onDesktopChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktopMq.addEventListener("change", onDesktopChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktopMq.removeEventListener("change", onDesktopChange);
    };
  }, []);

  // Scroll behavior: solid header, hide on scroll down, update scroll progress bar
  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > lastYRef.current && !menuOpenRef.current);

      if (progressRef.current) {
        const max = document.body.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      lastYRef.current = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const isPathActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href;

  const isNavItemActive = (item: NavItem) => {
    if (item.href && isPathActive(item.href)) return true;
    return Boolean(item.children?.some((child) => isPathActive(child.href)));
  };

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <div className="page-curtain" aria-hidden="true" />

      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${hidden && !menuOpen ? " is-hidden" : ""}${menuOpen ? " is-menu-open" : ""}`}
        id="site-header"
      >
        <div className="container header-inner">
          <Brand onClick={handleLinkClick} />

          <nav aria-label="Main">
            <ul className="nav">
              {NAV_ITEMS.map((item) => {
                const active = isNavItemActive(item);
                if (!item.children && item.href) {
                  return (
                    <li
                      key={item.label}
                      className={`nav-item${active ? " is-active" : ""}`}
                    >
                      <Link
                        className="nav-link"
                        href={item.href}
                        aria-current={isPathActive(item.href) ? "page" : undefined}
                        onClick={handleLinkClick}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.label}
                    className={`nav-item${active ? " is-active" : ""}`}
                  >
                    <button
                      className="nav-link"
                      type="button"
                      aria-haspopup="true"
                    >
                      {item.label}
                      <ChevronDownIcon />
                    </button>
                    <ul className="dropdown">
                      {item.children?.map((child) => (
                        <li
                          key={child.href}
                          className={child.divider ? "dropdown-divider" : undefined}
                        >
                          <Link
                            href={child.href}
                            aria-current={isPathActive(child.href) ? "page" : undefined}
                            onClick={handleLinkClick}
                          >
                            <strong>{child.label}</strong>
                            <span>{child.note}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            className="btn btn--gold header-cta"
            href="/join"
            onClick={handleLinkClick}
          >
            Express Interest
            <ArrowIcon />
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <nav
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        id="mobile-menu"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="container mobile-menu-inner">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="mobile-group">
              {item.children ? (
                <>
                  <h4>{item.label}</h4>
                  <ul className="mobile-links">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          tabIndex={menuOpen ? 0 : -1}
                          aria-current={isPathActive(child.href) ? "page" : undefined}
                          onClick={handleLinkClick}
                        >
                          <span>{child.label}</span>
                          <ArrowIcon />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : item.href ? (
                <ul className="mobile-links">
                  <li>
                    <Link
                      href={item.href}
                      tabIndex={menuOpen ? 0 : -1}
                      aria-current={isPathActive(item.href) ? "page" : undefined}
                      onClick={handleLinkClick}
                    >
                      <span>{item.label}</span>
                      <ArrowIcon />
                    </Link>
                  </li>
                </ul>
              ) : null}
            </div>
          ))}

          <div className="mobile-menu-cta">
            <Link
              className="btn btn--gold"
              href="/join"
              tabIndex={menuOpen ? 0 : -1}
              onClick={handleLinkClick}
            >
              Express Interest
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
