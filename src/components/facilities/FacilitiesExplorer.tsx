"use client";

import React, { useState } from "react";
import { facilitiesList, type FacilityItem } from "@/data/facilities";
import { RepresentativeImageBadge } from "@/components/ui/RepresentativeImageBadge";

const categories = [
  "All",
  "Academic & Tech",
  "Co-Curricular",
  "Campus Support",
] as const;

type FilterCat = (typeof categories)[number];

export function FacilitiesExplorer() {
  const [activeCategory, setActiveCategory] = useState<FilterCat>("All");

  const items: FacilityItem[] =
    activeCategory === "All"
      ? facilitiesList
      : facilitiesList.filter((f) => f.category === activeCategory);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter campus facilities"
        className="no-scrollbar flex flex-nowrap gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
      >
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(cat)}
              className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                active
                  ? "bg-navy-900 text-white ring-1 ring-gold-500/60"
                  : "border border-slate-200 bg-white text-charcoal-900 hover:bg-ice-50"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
        {items.map((facility) => (
          <article
            key={facility.id}
            id={facility.id}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-gold-500/60 hover:shadow-md scroll-mt-28"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
              <img
                src={facility.image}
                alt={facility.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
              <div className="absolute top-3.5 left-3.5">
                <span className="rounded-full bg-gold-500 px-3 py-1 text-[11px] font-semibold text-navy-950">
                  {facility.category}
                </span>
              </div>
              {facility.isRepresentativePlaceholder !== false && (
                <div className="absolute bottom-3 left-3.5">
                  <RepresentativeImageBadge />
                </div>
              )}
            </div>

            <div className="p-6 sm:p-7">
              <h2 className="font-serif text-2xl font-bold text-navy-900">
                {facility.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-royal-600">
                {facility.description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {facility.details}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
