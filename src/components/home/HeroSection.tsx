"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, ChevronLeft, ChevronRight, Compass } from "lucide-react";
import { heroSlides } from "@/data/home";
import { RepresentativeImageBadge } from "@/components/ui/RepresentativeImageBadge";

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <section
      aria-label="Jnana Bharathi School Hero"
      className="relative flex min-h-[600px] items-center overflow-hidden bg-navy-950 text-white sm:min-h-[640px] lg:min-h-[700px]"
    >
      {/* Background Image Slider */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide.id}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.imageAlt}
            fetchPriority={activeIndex === 0 ? "high" : "auto"}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle Dark Institutional Overlay for High Contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-950/78 to-navy-950/55"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950/85 to-transparent"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/45 bg-navy-900/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-gold-400 uppercase backdrop-blur-xs">
              {currentSlide.eyebrow}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-xs">
              <Award className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              <span>{currentSlide.highlight}</span>
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-6 font-serif text-4xl font-bold leading-[1.12] text-white whitespace-pre-line sm:text-5xl lg:text-[3.75rem]"
          >
            {currentSlide.headline}
          </motion.h1>

          <AnimatePresence mode="wait">
            <motion.p
              key={currentSlide.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg lg:text-xl"
            >
              {currentSlide.description}
            </motion.p>
          </AnimatePresence>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Link
              href="/admissions"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-lg shadow-navy-950/30 transition-all hover:bg-gold-400"
            >
              <span>Admission Enquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-all hover:border-gold-400 hover:bg-white/15"
            >
              <Compass className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <span>Explore Our School</span>
            </Link>
          </motion.div>

          {/* Slide Navigation Strip */}
          <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Hero slides">
              {heroSlides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                      isActive
                        ? "bg-white/15 text-gold-400 ring-1 ring-gold-500/60"
                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="mr-1.5 font-semibold text-gold-400">
                      0{idx + 1}.
                    </span>
                    <span>{slide.slideTitle}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <RepresentativeImageBadge label={currentSlide.placeholderLabel} />
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous hero slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-navy-900/70 text-white transition-colors hover:border-gold-400 hover:text-gold-400"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next hero slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-navy-900/70 text-white transition-colors hover:border-gold-400 hover:text-gold-400"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
