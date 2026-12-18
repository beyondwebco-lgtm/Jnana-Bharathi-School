"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroImages, type HeroImageSlide } from "@/config/hero";

const AUTOPLAY_INTERVAL_MS = 4000;
const TRANSITION_DURATION_MS = 1000;

export function HeroSection() {
  const total = heroImages.length;
  const [trackIndex, setTrackIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeIndex = total > 0 ? trackIndex % total : 0;

  // Detect reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Preload the next slide before its transition
  useEffect(() => {
    if (total <= 1) return;
    const nextSlide = heroImages[(activeIndex + 1) % total];
    if (!nextSlide) return;
    const img = new window.Image();
    img.src = nextSlide.src;
  }, [activeIndex, total]);

  const scheduleResume = useCallback(() => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 300);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    if (prefersReducedMotion) {
      setTransitionEnabled(false);
      setTrackIndex((prev) => (prev + 1) % total);
      return;
    }
    setTransitionEnabled(true);
    setTrackIndex((prev) => (prev >= total ? total : prev + 1));
  }, [total, prefersReducedMotion]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    if (prefersReducedMotion) {
      setTransitionEnabled(false);
      setTrackIndex((prev) => (prev - 1 + total) % total);
      return;
    }
    if (trackIndex === 0) {
      // Jump seamlessly to cloned tail (trackIndex = total) then animate left to total - 1
      setTransitionEnabled(false);
      setTrackIndex(total);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true);
          setTrackIndex(total - 1);
        });
      });
      return;
    }
    setTransitionEnabled(true);
    setTrackIndex((prev) => Math.max(0, prev - 1));
  }, [total, trackIndex, prefersReducedMotion]);

  const goToSlide = useCallback(
    (index: number) => {
      if (total <= 1) return;
      if (prefersReducedMotion) {
        setTransitionEnabled(false);
        setTrackIndex(index);
        return;
      }
      setTransitionEnabled(true);
      setTrackIndex(index);
    },
    [total, prefersReducedMotion]
  );

  // Seamless reset when landing on the cloned first slide at index === total
  useEffect(() => {
    if (trackIndex !== total || total <= 1) return;
    const fallback = setTimeout(() => {
      setTransitionEnabled(false);
      setTrackIndex(0);
    }, TRANSITION_DURATION_MS + 60);
    return () => clearTimeout(fallback);
  }, [trackIndex, total]);

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current || e.propertyName !== "transform") return;
    if (trackIndex === total) {
      setTransitionEnabled(false);
      setTrackIndex(0);
    }
  };

  // Automatic 5-second right-to-left loop
  useEffect(() => {
    if (total <= 1 || isPaused || prefersReducedMotion) return;
    const interval = setInterval(() => {
      goNext();
    }, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [total, isPaused, prefersReducedMotion, goNext]);

  // Mobile touch swipe support
  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsPaused(true);
    const touch = e.changedTouches[0];
    if (touch) {
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    const touch = e.changedTouches[0];
    touchStartRef.current = null;

    if (start && touch) {
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goNext();
        else goPrev();
      }
    }
    scheduleResume();
  };

  if (total === 0) return null;

  // Append a clone of the first slide for seamless right-to-left infinite looping
  const trackSlides: Array<HeroImageSlide & { key: string; isClone?: boolean }> =
    total > 1
      ? [
          ...heroImages.map((s) => ({ ...s, key: s.id })),
          { ...heroImages[0], key: `${heroImages[0].id}-clone`, isClone: true },
        ]
      : heroImages.map((s) => ({ ...s, key: s.id }));

  return (
    <section
      aria-label="Jnana Bharathi School Hero Image Carousel"
      aria-roledescription="carousel"
      className="group relative w-full overflow-hidden bg-white select-none"
      onMouseEnter={() => {
        if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
        setIsPaused(true);
      }}
      onMouseLeave={() => scheduleResume()}
      onFocusCapture={() => {
        if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
        setIsPaused(true);
      }}
      onBlurCapture={() => scheduleResume()}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <h1 className="sr-only">
        Jnana Bharathi School, Kalyandurg — Educational Excellence Since 1990
      </h1>
      {/* Responsive Aspect-Locked Viewport Container (prevents CLS across breakpoints) */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[80vh] lg:max-h-[680px] overflow-hidden bg-white touch-pan-y">
        <div
          ref={trackRef}
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
            transitionDuration:
              transitionEnabled && !prefersReducedMotion
                ? `${TRANSITION_DURATION_MS}ms`
                : "0ms",
          }}
          className={`flex h-full w-full will-change-transform ${
            transitionEnabled && !prefersReducedMotion
              ? "transition-transform ease-[cubic-bezier(0.22,1,0.36,1)]"
              : ""
          }`}
        >
          {trackSlides.map((slide, idx) => {
            const isFirstOrNext =
              idx === 0 ||
              idx === (activeIndex + 1) % total ||
              slide.isClone;

            return (
              <div
                key={slide.key}
                aria-hidden={slide.isClone ? true : idx !== activeIndex}
                className="relative h-full w-full shrink-0 bg-white"
              >
                <img
                  src={slide.src}
                  alt={slide.isClone ? "" : slide.alt}
                  width={slide.width}
                  height={slide.height}
                  loading={isFirstOrNext ? "eager" : "lazy"}
                  fetchPriority={idx === 0 ? "high" : "auto"}
                  decoding={idx === 0 ? "sync" : "async"}
                  draggable={false}
                  className={`block h-full w-full ${
                    slide.fit === "contain"
                      ? "object-contain p-3 sm:p-6"
                      : `object-cover ${slide.objectPosition}`
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Subtle Desktop Hover Previous / Next Controls */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous hero image"
              className="hidden md:inline-flex absolute top-1/2 left-4 z-10 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/45 text-white opacity-0 backdrop-blur-xs transition-all duration-300 hover:bg-navy-950/75 group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next hero image"
              className="hidden md:inline-flex absolute top-1/2 right-4 z-10 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/45 text-white opacity-0 backdrop-blur-xs transition-all duration-300 hover:bg-navy-950/75 group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}

        {/* Minimal Bottom-Center Pagination Dots */}
        {total > 1 && (
          <div
            role="tablist"
            aria-label="Hero slide pagination"
            className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-0.5 rounded-full bg-navy-950/35 px-2 py-0.5 backdrop-blur-xs sm:bottom-5 sm:gap-1 sm:px-2.5 sm:py-1"
          >
            {heroImages.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${idx + 1} of ${total}`}
                  onClick={() => goToSlide(idx)}
                  className="inline-flex min-h-[26px] min-w-[22px] items-center justify-center rounded-full px-0.5 focus-visible:outline-2 focus-visible:outline-gold-400"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-6 bg-gold-400"
                        : "w-2 bg-white/70 hover:bg-white"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
