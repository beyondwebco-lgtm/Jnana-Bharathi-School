"use client";

import React, { useCallback, useState } from "react";
import { Expand, Palette, Trophy } from "lucide-react";
import {
  allCompetitionPhotos,
  outdoorAndArtsCompetitionPhotos,
  recognitionGroupPhotos,
  recognitionPortraitPhotos,
} from "@/data/competitionsShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ImageLightboxModal } from "@/components/ui/ImageLightboxModal";

export function CompetitionsAndRecognitionSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openById = (id: string) => {
    const idx = allCompetitionPhotos.findIndex((item) => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + allCompetitionPhotos.length) %
          allCompetitionPhotos.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % allCompetitionPhotos.length
    );
  }, []);

  return (
    <section
      id="competitions-recognition"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Competitions & Student Recognition"
          title="Talent Competitions, Creative Arts & Felicitation"
          description="Celebrating student participation in Eenadu Pratibha Patava Potilu, outdoor drawing competitions, pencil shading activities and campus prize distribution at Jnana Bharathi Institutions."
          align="center"
        />

        {/* Part 1: Award Presentations & Campus Felicitation */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
              <Trophy className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-serif text-xl font-bold text-navy-900 sm:text-2xl">
              Prize Distribution &amp; Student Felicitation
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {recognitionGroupPhotos.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <figure className="group overflow-hidden rounded-2xl border border-gold-500/35 bg-ivory-50 shadow-xs transition-all hover:border-gold-500 hover:shadow-md">
                  <button
                    type="button"
                    onClick={() => openById(item.id)}
                    aria-label={`View full-screen image: ${item.title}`}
                    className="relative block w-full text-left focus:outline-none"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-navy-950">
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
                    <figcaption className="bg-ivory-50 p-4 text-navy-900 sm:bg-transparent sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-5 sm:text-white">
                      <h4 className="font-serif text-base font-bold leading-snug sm:text-xl">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm sm:text-slate-200">
                        {item.caption}
                      </p>
                    </figcaption>
                  </button>
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {recognitionPortraitPhotos.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-ivory-50 shadow-xs transition-all hover:border-gold-500/60 hover:shadow-md">
                  <button
                    type="button"
                    onClick={() => openById(item.id)}
                    aria-label={`View full-screen image: ${item.title}`}
                    className="flex flex-1 flex-col text-left focus:outline-none"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-navy-950">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/88 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                        <span className="rounded-full bg-gold-500 px-2.5 py-0.5 text-[11px] font-semibold text-navy-950">
                          {item.tag}
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-950/75 text-white transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                          <Expand className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white">
                        <h4 className="font-serif text-base font-bold leading-snug sm:text-lg">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-200">
                          {item.caption}
                        </p>
                      </figcaption>
                    </div>
                  </button>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Part 2: Outdoor Drawing Competition & Pencil Shading */}
        <div className="mt-14">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
              <Palette className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-serif text-xl font-bold text-navy-900 sm:text-2xl">
              Outdoor Drawing Competition &amp; Pencil Shading Art
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {outdoorAndArtsCompetitionPhotos.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <figure className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-gold-500/60 hover:shadow-md">
                  <button
                    type="button"
                    onClick={() => openById(item.id)}
                    aria-label={`View full-screen image: ${item.title}`}
                    className="relative block w-full text-left focus:outline-none"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-navy-950">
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
                      <h4 className="font-serif text-base font-bold leading-snug sm:text-xl">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm sm:text-slate-200">
                        {item.caption}
                      </p>
                    </figcaption>
                  </button>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <ImageLightboxModal
        items={allCompetitionPhotos}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
      />
    </section>
  );
}
