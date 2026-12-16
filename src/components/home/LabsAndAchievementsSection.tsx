"use client";

import React, { useCallback, useState } from "react";
import { Expand, FlaskConical, Medal } from "lucide-react";
import {
  allLabsAndAchievementsPhotos,
  handsOnFacilitiesPhotos,
  studentAwardsAndHonoursPhotos,
} from "@/data/labsAndAchievements";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ImageLightboxModal } from "@/components/ui/ImageLightboxModal";

export function LabsAndAchievementsSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openById = (id: string) => {
    const idx = allLabsAndAchievementsPhotos.findIndex(
      (item) => item.id === id
    );
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + allLabsAndAchievementsPhotos.length) %
          allLabsAndAchievementsPhotos.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % allLabsAndAchievementsPhotos.length
    );
  }, []);

  return (
    <section
      id="labs-and-achievements"
      className="bg-ice-50/70 py-16 sm:py-20 lg:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Practical Labs & Student Honours"
          title="Science Labs, Music, Sports Rooms & Award Winners"
          description="Hands-on laboratories, dedicated sports and music rooms, practical electronics activities, trophy teams and student medalists at Jnana Bharathi Institutions."
          align="center"
        />

        {/* Part 1: Science Lab, Practical Electronics, Sports & Music Rooms */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-serif text-xl font-bold text-navy-900 sm:text-2xl">
              Laboratories, Practical Learning &amp; Activity Rooms
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {handsOnFacilitiesPhotos.map((item, idx) => (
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
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/88 via-navy-950/20 to-transparent" />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                        <span className="rounded-full bg-gold-500 px-3 py-1 text-[11px] font-semibold text-navy-950">
                          {item.tag}
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-950/75 text-white transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                          <Expand className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                        <h4 className="font-serif text-lg font-bold leading-snug sm:text-xl">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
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

        {/* Part 2: Trophy Teams, Medalists & Merit Certificates */}
        <div className="mt-14">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
              <Medal className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-serif text-xl font-bold text-navy-900 sm:text-2xl">
              Trophy Champions, Medalists &amp; Certificate Holders
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {studentAwardsAndHonoursPhotos.map((item, idx) => (
              <Reveal key={item.id} delay={Math.min(idx * 0.05, 0.25)}>
                <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-500/35 bg-white shadow-xs transition-all hover:border-gold-500 hover:shadow-md">
                  <button
                    type="button"
                    onClick={() => openById(item.id)}
                    aria-label={`View full-screen image: ${item.title}`}
                    className="flex flex-1 flex-col text-left focus:outline-none"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                        <span className="rounded-full bg-gold-500 px-2.5 py-0.5 text-[11px] font-semibold text-navy-950">
                          {item.tag}
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-950/75 text-white transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                          <Expand className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                    <figcaption className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h4 className="font-serif text-lg font-bold text-navy-900">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {item.caption}
                        </p>
                      </div>
                    </figcaption>
                  </button>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <ImageLightboxModal
        items={allLabsAndAchievementsPhotos}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
      />
    </section>
  );
}
