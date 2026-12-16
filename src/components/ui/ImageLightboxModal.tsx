"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxSlide {
  id: string;
  title: string;
  tag: string;
  caption: string;
  image: string;
  imageAlt: string;
}

interface ImageLightboxModalProps {
  items: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ImageLightboxModal({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: ImageLightboxModalProps) {
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  const activeItem =
    activeIndex !== null ? (items[activeIndex] ?? null) : null;

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/92 p-2.5 sm:p-4 backdrop-blur-sm"
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (Math.abs(delta) > 45) {
              if (delta > 0) onPrev();
              else onNext();
            }
            touchStartX.current = null;
          }}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-gold-500/35 bg-navy-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white sm:px-5 sm:py-3.5">
              <div className="min-w-0">
                <span className="text-[11px] font-semibold tracking-wider text-gold-400 uppercase">
                  {activeItem.tag}
                </span>
                <h3 className="truncate font-serif text-base font-semibold sm:text-lg">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10"
                aria-label="Close image preview"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-navy-950">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                className="max-h-[72vh] w-full object-contain"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous image"
                    className="absolute top-1/2 left-2 -translate-y-1/2 inline-flex h-9 w-9 sm:left-3 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/20 bg-navy-950/80 text-white transition-colors hover:bg-gold-500 hover:text-navy-950"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next image"
                    className="absolute top-1/2 right-2 -translate-y-1/2 inline-flex h-9 w-9 sm:right-3 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/20 bg-navy-950/80 text-white transition-colors hover:bg-gold-500 hover:text-navy-950"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-2 border-t border-white/10 px-5 py-4 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
              <p>{activeItem.caption}</p>
              <span className="shrink-0 text-xs text-gold-400">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
