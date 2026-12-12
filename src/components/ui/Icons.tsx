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

export function EyeIcon({ off = false }: { off?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
      {off && (
        <path
          d="M4 4l16 16"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function LockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4.5" y="11" width="15" height="9.5" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M8 11V7.8a4 4 0 0 1 8 0V11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.8.14-1.57.38-2.29V6.61H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4 3.1C6.23 6.87 8.88 4.76 12 4.76Z"
      />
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
