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

        {/* Asymmetric Bento Grid of All 10 Facilities */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {facilitiesList.map((facility, idx) => {
            const spanClasses =
              idx === 0
                ? "lg:col-span-6 lg:row-span-2 min-h-[340px]"
                : idx === 5
                  ? "lg:col-span-6 min-h-[260px]"
                  : idx === 1 || idx === 2
                    ? "lg:col-span-3 min-h-[250px]"
                    : "lg:col-span-3 min-h-[250px]";

            return (
              <Reveal
                key={facility.id}
                delay={Math.min(idx * 0.04, 0.25)}
                className={spanClasses}
              >
                <article className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 shadow-xs">
                  <img
                    src={facility.image}
                    alt={facility.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/92 via-navy-950/45 to-navy-950/15" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-gold-500 px-2.5 py-0.5 text-[11px] font-semibold text-navy-950">
                      {facility.category}
                    </span>
                    <RepresentativeImageBadge label="Representative Visual" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <h3
                      className={`font-serif font-bold leading-snug ${
                        idx === 0 ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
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
