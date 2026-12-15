import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { academicProgrammes } from "@/data/academics";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { RepresentativeImageBadge } from "@/components/ui/RepresentativeImageBadge";

export function AcademicProgrammesSection() {
  return (
    <section className="bg-ice-50/70 py-16 sm:py-20 lg:py-24 border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Academic Programmes"
            title="Building Strong Foundations for a Successful Future"
            description="Structured learning pathways from primary grades to secondary education, supported by IIT-JEE Foundation coaching and academic enrichment."
          />
          <Link
            href="/academics"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-royal-600 transition-colors hover:text-navy-900"
          >
            <span>Explore All Academics</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {academicProgrammes.map((programme) => (
            <StaggerItem key={programme.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-gold-500/60 hover:shadow-lg">
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                  <img
                    src={programme.image}
                    alt={programme.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="rounded-full bg-gold-500 px-3 py-1 text-[11px] font-semibold text-navy-950">
                      {programme.shortTag}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3.5">
                    <RepresentativeImageBadge />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-navy-900 sm:text-2xl">
                      {programme.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {programme.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <Link
                      href={programme.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal-600 transition-colors hover:text-navy-900"
                    >
                      <span>View Programme Details</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
