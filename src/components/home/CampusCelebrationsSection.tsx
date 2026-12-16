"use client";

import React, { useCallback, useState } from "react";
import { CalendarHeart, Expand, Sparkles } from "lucide-react";
import {
  allCampusCelebrationItems,
  communityAndWellnessPhotos,
  featuredCelebrationPhotos,
  portraitCelebrationHighlights,
  type CampusCelebrationItem,
} from "@/data/campusCelebrations";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ImageLightboxModal } from "@/components/ui/ImageLightboxModal";

export function CampusCelebrationsSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openById = (id: string) => {
    const idx = allCampusCelebrationItems.findIndex((item) => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + allCampusCelebrationItems.length) %
          allCampusCelebrationItems.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % allCampusCelebrationItems.length
    );
  }, []);

  const renderLandscapeCard = (
    item: CampusCelebrationItem,
    aspectClass: string,
    delay: number
  ) => (
    <Reveal key={item.id} delay={delay}>
      <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-gold-500/60 hover:shadow-md">
        <button
          type="button"
          onClick={() => openById(item.id)}
          aria-label={`View full-screen image: ${item.title}`}
          className="relative block w-full text-left focus:outline-none"
        >
          <div
            className={`relative w-full overflow-hidden bg-navy-950 ${aspectClass}`}
          >
            <img
              src={item.image}
              alt={item.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-navy-950/88 via-navy-950/20 to-transparent" />
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
              <span className="rounded-full bg-gold-500 px-3 py-1 text-[11px] font-semibold text-navy-950">
                {item.tag}
              </span>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-950/75 text-white transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>
          <figcaption className="bg-white p-4 text-navy-900 sm:bg-transparent sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-5 sm:text-white">
            <h4 className="font-serif text-base font-bold leading-snug sm:text-lg">
              {item.title}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-slate-200">
              {item.caption}
            </p>
          </figcaption>
        </button>
      </figure>
    </Reveal>
  );

  return (
    <section
      id="campus-celebrations"
      className="bg-ivory-50 py-16 sm:py-20 lg:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="School Events & House Spirit"
          title="Celebrations, Yoga & Inter-House Competitions"
          description="From Independence Day stage recognitions and Teachers' Day gratitude to mass yoga sessions, peer study and Spell Bee house competitions at Jnana Bharathi Institutions."
          align="center"
        />

        {/* Part 1: Teachers' Day, Yoga & Student Spirit */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
              <CalendarHeart className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-serif text-xl font-bold text-navy-900 sm:text-2xl">
              Teachers&apos; Day Tribute, Yoga &amp; Campus Community
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {featuredCelebrationPhotos.map((item, idx) =>
              renderLandscapeCard(item, "aspect-[16/9]", idx * 0.05)
            )}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {communityAndWellnessPhotos.map((item, idx) =>
              renderLandscapeCard(item, "aspect-[16/10]", idx * 0.06)
            )}
          </div>
        </div>

        {/* Part 2: Independence Day Honours, Spell Bee & Peer Learning */}
        <div className="mt-14">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-serif text-xl font-bold text-navy-900 sm:text-2xl">
              Independence Day Honours, Spell Bee &amp; Peer Study
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {portraitCelebrationHighlights.map((item, idx) => {
              const isContain = item.fitMode === "contain";
              return (
                <Reveal key={item.id} delay={idx * 0.05}>
                  <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-500/35 bg-white shadow-xs transition-all hover:border-gold-500 hover:shadow-md">
                    <button
                      type="button"
                      onClick={() => openById(item.id)}
                      aria-label={`View full-screen image: ${item.title}`}
                      className="flex flex-1 flex-col text-left focus:outline-none"
                    >
                      <div
                        className={`relative aspect-[2/3] w-full overflow-hidden ${
                          isContain ? "bg-ivory-50 p-2" : "bg-navy-950"
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          loading="lazy"
                          className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                            isContain
                              ? "rounded-xl object-contain"
                              : "object-cover object-top"
                          }`}
                        />
                        {!isContain && (
                          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent" />
                        )}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                          <span className="rounded-full bg-gold-500 px-2.5 py-0.5 text-[11px] font-semibold text-navy-950">
                            {item.tag}
                          </span>
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-950/80 text-white transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                            <Expand className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                      <figcaption className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <h4 className="font-serif text-base font-bold text-navy-900">
                            {item.title}
                          </h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {item.caption}
                          </p>
                        </div>
                      </figcaption>
                    </button>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <ImageLightboxModal
        items={allCampusCelebrationItems}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
      />
    </section>
  );
}
