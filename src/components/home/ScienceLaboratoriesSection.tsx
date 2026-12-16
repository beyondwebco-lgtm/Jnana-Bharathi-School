"use client";

import React, { useCallback, useState } from "react";
import { Atom, Expand, FlaskConical, Microscope } from "lucide-react";
import {
  allScienceLabPhotos,
  scienceLabGroups,
  type ScienceLabGroup,
} from "@/data/scienceLabs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ImageLightboxModal } from "@/components/ui/ImageLightboxModal";

const groupIcons: Record<ScienceLabGroup["id"], typeof FlaskConical> = {
  chemistry: FlaskConical,
  physics: Atom,
  biology: Microscope,
};

export function ScienceLaboratoriesSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openById = (id: string) => {
    const idx = allScienceLabPhotos.findIndex((item) => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + allScienceLabPhotos.length) % allScienceLabPhotos.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % allScienceLabPhotos.length
    );
  }, []);

  return (
    <section
      id="science-laboratories"
      className="relative overflow-hidden bg-navy-900 py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-royal-600/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Dedicated Science Laboratories"
          title="Physics, Chemistry & Biology Laboratories"
          description="Practical experimentation and scientific inquiry supported by dedicated Chemistry, Physics and Biology laboratories at Jnana Bharathi Institutions."
          align="center"
          theme="dark"
        />

        <div className="mt-12 space-y-12">
          {scienceLabGroups.map((group) => {
            const Icon = groupIcons[group.id];
            return (
              <div key={group.id}>
                <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-500/40 bg-navy-950 text-gold-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-white sm:text-2xl">
                        {group.heading}
                      </h3>
                      <p className="text-xs text-slate-300 sm:text-sm">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className={`grid gap-5 ${group.columnsClass}`}>
                  {group.items.map((item, idx) => (
                    <Reveal key={item.id} delay={idx * 0.05}>
                      <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-navy-800/70 shadow-sm transition-all hover:border-gold-400/70 hover:bg-navy-800">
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
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                            <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                              <span className="rounded-full bg-gold-500 px-2.5 py-0.5 text-[11px] font-semibold text-navy-950">
                                {item.tag}
                              </span>
                              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-950/80 text-white transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                                <Expand className="h-4 w-4" aria-hidden="true" />
                              </span>
                            </div>
                          </div>
                          <figcaption className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                            <div>
                              <h4 className="font-serif text-base font-bold text-white sm:text-lg">
                                {item.title}
                              </h4>
                              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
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
            );
          })}
        </div>
      </div>

      <ImageLightboxModal
        items={allScienceLabPhotos}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
      />
    </section>
  );
}
