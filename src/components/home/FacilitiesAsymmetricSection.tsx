import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { facilitiesList } from "@/data/facilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { RepresentativeImageBadge } from "@/components/ui/RepresentativeImageBadge";

export function FacilitiesAsymmetricSection() {
  return (
    <section className="bg-ice-50/60 py-16 sm:py-20 lg:py-24 border-t border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Campus Facilities"
            title="An Environment Designed for Excellence"
            description="Every space at Jnana Bharathi Institutions is structured to support academic focus, technology exposure, physical fitness and student well-being."
          />
          <Link
            href="/facilities"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-royal-600"
          >
            <span>View All Facilities</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Bento Grid of Campus Facilities */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {facilitiesList.map((facility, idx) => {
            const spanClasses =
              idx === 0
                ? "lg:col-span-6 min-h-[300px]"
                : idx <= 2
                  ? "lg:col-span-3 min-h-[300px]"
                  : idx >= 6
                    ? "lg:col-span-6 min-h-[280px] sm:min-h-[300px]"
                    : facility.gridSpan === "wide"
                      ? "sm:col-span-2 lg:col-span-12 min-h-[280px] sm:min-h-[340px]"
                      : "lg:col-span-4 min-h-[260px]";

            return (
              <Reveal
                key={facility.id}
                delay={Math.min(idx * 0.04, 0.25)}
                className={spanClasses}
              >
                <article className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 shadow-xs sm:min-h-[290px]">
                  <img
                    src={facility.image}
                    alt={facility.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/92 via-navy-950/45 to-navy-950/15" />

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 p-3.5 sm:p-4">
                    <span className="rounded-full bg-gold-500 px-2.5 py-0.5 text-[11px] font-semibold text-navy-950">
                      {facility.category}
                    </span>
                    {facility.isRepresentativePlaceholder !== false && (
                      <RepresentativeImageBadge label="Representative Visual" />
                    )}
                  </div>

                  <div className="relative z-10 mt-10 p-4 text-white sm:p-5">
                    <h3
                      className={`font-serif font-bold leading-snug ${
                        idx === 0 ? "text-xl sm:text-2xl lg:text-3xl" : "text-lg sm:text-xl"
                      }`}
                    >
                      {facility.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {facility.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
