"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from "@/data/gallery";
import { RepresentativeImageBadge } from "@/components/ui/RepresentativeImageBadge";

interface GallerySectionClientProps {
  initialLimit?: number;
}

export function GallerySectionClient({
  initialLimit,
}: GallerySectionClientProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const visibleItems =
    initialLimit && selectedCategory === "All"
      ? filteredItems.slice(0, initialLimit)
      : filteredItems;

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  return (
    <div>
      {/* Category Filter Pills (horizontal swipe on mobile, wrapped on tablet/desktop) */}
      <div
        role="tablist"
        aria-label="Filter gallery by category"
        className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
      >
        {galleryCategories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                active
                  ? "bg-navy-900 text-white shadow-sm ring-1 ring-gold-500/60"
                  : "border border-slate-200 bg-white text-charcoal-900 hover:border-navy-900/30 hover:bg-ice-50"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Masonry-Style Responsive Grid */}
      <div className="mt-8 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {visibleItems.map((item, idx) => {
          const aspectClass =
            item.aspect === "tall"
              ? "aspect-[4/5]"
              : item.aspect === "wide"
                ? "aspect-[16/10]"
                : "aspect-[4/3]";

          return (
            <motion.figure
              key={item.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-lg"
            >
              <button
                type="button"
                onClick={() => openLightbox(idx)}
                className="relative block w-full text-left focus:outline-none"
                aria-label={`View full-screen preview of ${item.title}`}
              >
                <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-500 ${
                      item.fit === "contain"
                        ? "bg-ivory-50 object-contain p-1.5 group-hover:scale-[1.02]"
                        : "object-cover group-hover:scale-105"
                    }`}
                  />
                  <div className="hidden sm:block pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />

                  <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                    <span className="rounded-full bg-gold-500 px-2.5 py-0.5 text-[11px] font-semibold text-navy-950">
                      {item.category}
                    </span>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-950/75 text-white transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  {item.isRepresentativePlaceholder && (
                    <div className="absolute right-3 bottom-3 left-3 sm:bottom-14">
                      <RepresentativeImageBadge />
                    </div>
                  )}
                </div>

                <figcaption className="bg-white p-3.5 text-navy-900 sm:bg-transparent sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-4 sm:text-white">
                  <h3 className="font-serif text-base font-semibold leading-snug sm:text-lg">
                    {item.title}
                  </h3>
                </figcaption>
              </button>
            </motion.figure>
          );
        })}
      </div>

      {/* Fullscreen Lightbox with Keyboard & Mobile Swipe Support */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/92 p-2.5 sm:p-4 backdrop-blur-sm"
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              if (Math.abs(delta) > 45) {
                if (delta > 0) showPrev();
                else showNext();
              }
              touchStartX.current = null;
            }}
          >
            <div
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-gold-500/30 bg-navy-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white sm:px-5 sm:py-3.5">
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold tracking-wider text-gold-400 uppercase">
                    {activeItem.category}
                  </span>
                  <h3 className="truncate font-serif text-base font-semibold sm:text-lg">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10"
                  aria-label="Close gallery preview"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-navy-950">
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  className="max-h-[68vh] w-full object-contain"
                />

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="absolute top-1/2 left-2 -translate-y-1/2 inline-flex h-9 w-9 sm:left-3 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-navy-950/80 text-white border border-white/20 transition-colors hover:bg-gold-500 hover:text-navy-950"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute top-1/2 right-2 -translate-y-1/2 inline-flex h-9 w-9 sm:right-3 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-navy-950/80 text-white border border-white/20 transition-colors hover:bg-gold-500 hover:text-navy-950"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col gap-2 border-t border-white/10 px-5 py-4 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
                <p>{activeItem.caption}</p>
                <span className="shrink-0 text-xs text-gold-400">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
