import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { managementLeadership } from "@/data/management";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SchoolCrest } from "@/components/ui/SchoolCrest";

export function ManagementSection({
  showViewAllLink = true,
}: {
  showViewAllLink?: boolean;
}) {
  return (
    <section className="bg-ice-50/75 py-16 sm:py-20 lg:py-24 border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Management & Leadership"
            title="Guided by Experience. Inspired by Excellence."
            description="Dedicated institutional leadership guiding academic standards, discipline and holistic student growth."
          />
          {showViewAllLink && (
            <Link
              href="/management"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-royal-600 transition-colors hover:text-navy-900"
            >
              <span>View Leadership Directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {managementLeadership.map((member) => (
            <StaggerItem key={member.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-500/35 bg-white shadow-xs transition-all hover:border-gold-500 hover:shadow-md">
                {/* Consistent Portrait Frame */}
                <div className="relative aspect-[4/4.5] overflow-hidden bg-gradient-to-b from-navy-900 to-navy-950">
                  {member.portraitImage ? (
                    <img
                      src={member.portraitImage}
                      alt={member.portraitAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
                      role="img"
                      aria-label={member.portraitAlt}
                    >
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold-500/70 bg-navy-800/80 shadow-inner">
                        <span className="font-serif text-2xl font-bold tracking-wider text-gold-400">
                          {member.initials}
                        </span>
                      </div>
                      <div className="mt-4 flex items-center gap-1.5 opacity-80">
                        <SchoolCrest size={20} variant="dark" />
                        <span className="text-[11px] font-medium tracking-wide text-slate-300">
                          Official Portrait Pending
                        </span>
                      </div>
                    </div>
                  )}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gold-500"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-center p-6 text-center">
                  <h3 className="font-serif text-xl font-bold text-navy-900">
                    {member.name}
                  </h3>
                  {member.qualification && (
                    <p className="mt-1 text-xs font-semibold tracking-wide text-slate-600">
                      {member.qualification}
                    </p>
                  )}
                  <p className="mt-1.5 text-sm font-medium text-royal-600">
                    {member.role}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
