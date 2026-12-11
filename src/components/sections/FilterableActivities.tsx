"use client";

import { useState } from "react";
import { RECENT_ACTIVITIES, type UnitFilterValue } from "@/data/content";
import { UnitFilterBar } from "@/components/ui/UnitFilterBar";

export function FilterableActivities() {
  const [filter, setFilter] = useState<UnitFilterValue>("all");

  const visibleItems =
    filter === "all"
      ? RECENT_ACTIVITIES
      : RECENT_ACTIVITIES.filter((item) => item.unit === filter);

  return (
    <>
      <UnitFilterBar activeFilter={filter} onChange={setFilter} />
      <div className="grid grid-3" id="activity-grid">
        {visibleItems.map((item) => {
          const mediaToneClass =
            item.mediaTone === "red"
              ? " media--red"
              : item.mediaTone === "gold"
                ? " media--gold"
                : "";
          return (
            <article className="card filter-item" key={item.id}>
              <div className={`media${mediaToneClass}`}>
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="card-body">
                <div className="card-meta">
                  <span className={`unit-badge ${item.badgeClass}`}>
                    {item.unitLabel}
                  </span>
                  <span className="unit-badge unit-badge--sample">Sample</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
