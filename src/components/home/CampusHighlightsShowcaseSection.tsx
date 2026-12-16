"use client";

import React, { useCallback, useState } from "react";
import { Award, Expand, Users } from "lucide-react";
import {
  academicMilestonePosters,
  allCampusShowcaseItems,
  campusDrillAndAssemblyPhotos,
} from "@/data/campusShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ImageLightboxModal } from "@/components/ui/ImageLightboxModal";

export function CampusHighlightsShowcaseSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openById = (id: string) => {
    const idx = allCampusShowcaseItems.findIndex((item) => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + allCampusShowcaseItems.length) %
          allCampusShowcaseItems.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % allCampusShowcaseItems.length
    );
  }, []);

  const [iitPoster, fa1Rankers, iitOnline] = academicMilestonePosters;

  return (
    <section
      id="campus-milestones"
      className="bg-ice-50/75 py-16 sm:py-20 lg:py-24 border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Campus Moments & Academic Milestones"
          title="Discipline, Daily Fitness & IIT Exam Readiness"
          description="Authentic glimpses of morning assemblies, physical fitness drills, IIT-based online examinations and student rankers at Jnana Bharathi High School, Kalyandurg."
          align="center"
        />

        {/* Part 1: Morning Assembly & Physical Training */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
              <Users className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-serif text-xl font-bold text-navy-900 sm:text-2xl">
              Morning Assembly &amp; Physical Fitness Drills
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {campusDrillAndAssemblyPhotos.map((item, idx) => (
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
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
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

        {/* Part 2: IIT Online Examinations & FA-1 Rankers */}
        <div className="mt-14">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
              <Award className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-serif text-xl font-bold text-navy-900 sm:text-2xl">
              IIT Online Examinations &amp; FA-1 Rankers (2026–27)
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {iitPoster && (
              <Reveal className="lg:col-span-5">
                <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-500/40 bg-white shadow-xs transition-all hover:border-gold-500 hover:shadow-md">
                  <button
                    type="button"
                    onClick={() => openById(iitPoster.id)}
                    aria-label={`View full-screen image: ${iitPoster.title}`}
                    className="relative flex flex-1 flex-col text-left focus:outline-none"
                  >
                    <div className="relative flex flex-1 items-center justify-center bg-ivory-50 p-3">
                      <img
                        src={iitPoster.image}
                        alt={iitPoster.imageAlt}
                        loading="lazy"
                        className="max-h-[540px] w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <span className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-950/80 text-white shadow-sm transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                        <Expand className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <figcaption className="border-t border-slate-200 bg-white p-5">
                      <span className="inline-block rounded-full bg-ice-50 px-2.5 py-0.5 text-[11px] font-semibold text-royal-600">
                        {iitPoster.tag}
                      </span>
                      <h4 className="mt-2 font-serif text-lg font-bold text-navy-900">
                        {iitPoster.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {iitPoster.caption}
                      </p>
                    </figcaption>
                  </button>
                </figure>
              </Reveal>
            )}

            <div className="flex flex-col gap-6 lg:col-span-7">
              {[fa1Rankers, iitOnline].filter(Boolean).map((item, idx) => (
                <Reveal key={item.id} delay={0.08 * (idx + 1)}>
                  <figure className="group overflow-hidden rounded-2xl border border-gold-500/40 bg-white shadow-xs transition-all hover:border-gold-500 hover:shadow-md">
                    <button
                      type="button"
                      onClick={() => openById(item.id)}
                      aria-label={`View full-screen image: ${item.title}`}
                      className="block w-full text-left focus:outline-none"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-12 sm:items-center">
                        <div className="relative bg-ivory-50 p-2.5 sm:col-span-7">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            loading="lazy"
                            className="aspect-[3/2] w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                          <span className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-950/80 text-white transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                            <Expand className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>
                        <figcaption className="p-5 sm:col-span-5">
                          <span className="inline-block rounded-full bg-ice-50 px-2.5 py-0.5 text-[11px] font-semibold text-royal-600">
                            {item.tag}
                          </span>
                          <h4 className="mt-2 font-serif text-lg font-bold text-navy-900">
                            {item.title}
                          </h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {item.caption}
                          </p>
                          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-royal-600">
                            Click to view full size
                          </span>
                        </figcaption>
                      </div>
                    </button>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ImageLightboxModal
        items={allCampusShowcaseItems}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
      />
    </section>
  );
}
