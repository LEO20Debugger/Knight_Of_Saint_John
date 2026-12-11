"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set());

  const toggle = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div className="faq" data-stagger="70">
      {items.map((item, idx) => {
        const isOpen = openIndices.has(idx);
        return (
          <div
            key={item.question}
            className={`faq-item${isOpen ? " is-open" : ""}`}
            data-reveal=""
          >
            <button
              className="faq-q"
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-${idx}`}
              onClick={() => toggle(idx)}
            >
              {item.question}
              <span className="plus" aria-hidden="true" />
            </button>
            <div className="faq-a" id={`faq-${idx}`}>
              <div>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
