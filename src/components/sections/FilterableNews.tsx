"use client";

import { useState } from "react";
import { NEWS_STORIES, type UnitFilterValue } from "@/data/content";
import { UnitFilterBar } from "@/components/ui/UnitFilterBar";

export function FilterableNews() {
  const [filter, setFilter] = useState<UnitFilterValue>("all");

  const visibleItems =
    filter === "all"
      ? NEWS_STORIES
      : NEWS_STORIES.filter((item) => item.unit === filter);

  return (
    <>
      <UnitFilterBar activeFilter={filter} onChange={setFilter} />
      <div className="grid grid-3" id="news-grid">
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
                  <span>{item.category}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div>
                  <span className="unit-badge unit-badge--sample">Sample</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
