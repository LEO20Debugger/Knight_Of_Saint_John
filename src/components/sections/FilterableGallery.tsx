"use client";

import { useState } from "react";
import { GALLERY_ITEMS, type UnitFilterValue } from "@/data/content";
import { UnitFilterBar } from "@/components/ui/UnitFilterBar";

export function FilterableGallery() {
  const [filter, setFilter] = useState<UnitFilterValue>("all");

  const visibleItems =
    filter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.unit === filter);

  return (
    <>
      <UnitFilterBar activeFilter={filter} onChange={setFilter} />
      <div className="gallery" id="gallery-grid">
        {visibleItems.map((item) => {
          const mediaToneClass =
            item.mediaTone === "red"
              ? " media--red"
              : item.mediaTone === "gold"
                ? " media--gold"
                : "";
          return (
            <figure className="filter-item" key={item.id}>
              <div className={`media${mediaToneClass}`}>
                <div className="media-placeholder">
                  <div>Approved photograph</div>
                </div>
              </div>
              <figcaption className="media-caption">
                <span className={`unit-badge ${item.badgeClass}`}>
                  {item.unitLabel}
                </span>{" "}
                {item.caption}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </>
  );
}
