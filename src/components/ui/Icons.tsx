import React from "react";

export function ArrowIcon({ className = "arrow" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function PrevArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M15 8H2M7 3L2 8l5 5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ArrowUpIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 14V2.5M3.5 7L8 2.5 12.5 7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LargeArrowIcon({ className = "go" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M2 11h17M13 5l6 6-6 6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ChevronDownIcon() {
  return (
    <svg className="chev" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 5l-7 7 7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <path d="M7 17l7 7 13-14" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function PhotoPlaceholderIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="4" y="8" width="32" height="24" rx="2" stroke="currentColor" />
      <circle cx="14" cy="17" r="3" stroke="currentColor" />
      <path d="M4 28l10-8 8 6 6-4 8 6" stroke="currentColor" />
    </svg>
  );
}

export function PillarIcon({ type }: { type: "faith" | "charity" | "unity" | "service" }) {
  switch (type) {
    case "faith":
      return (
        <svg className="pillar-icon" viewBox="0 0 52 52" fill="none" aria-hidden="true">
          <path d="M26 6v40M14 18h24" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="26" cy="26" r="22" stroke="currentColor" strokeOpacity=".25" />
        </svg>
      );
    case "charity":
      return (
        <svg className="pillar-icon" viewBox="0 0 52 52" fill="none" aria-hidden="true">
          <path
            d="M26 42S8 31 8 19a9 9 0 0 1 18-2 9 9 0 0 1 18 2c0 12-18 23-18 23z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "unity":
      return (
        <svg className="pillar-icon" viewBox="0 0 52 52" fill="none" aria-hidden="true">
          <circle cx="19" cy="26" r="12" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="33" cy="26" r="12" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "service":
      return (
        <svg className="pillar-icon" viewBox="0 0 52 52" fill="none" aria-hidden="true">
          <path
            d="M8 30l10 10h16l10-10M14 30V16l6 6 6-12 6 12 6-6v14"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
