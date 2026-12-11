"use client";

import { UNIT_FILTER_OPTIONS, type UnitFilterValue } from "@/data/content";

interface UnitFilterBarProps {
  activeFilter: UnitFilterValue;
  onChange: (value: UnitFilterValue) => void;
}

export function UnitFilterBar({ activeFilter, onChange }: UnitFilterBarProps) {
  return (
    <div
      className="filters"
      role="group"
      aria-label="Filter by unit"
      data-reveal=""
    >
      {UNIT_FILTER_OPTIONS.map((option) => (
        <button
          key={option.value}
          className="chip"
          type="button"
          aria-pressed={activeFilter === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
