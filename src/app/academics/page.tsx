import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { academicProgrammes } from "@/data/academics";
import { skillProgrammes } from "@/data/home";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AcademicSubnav } from "@/components/academics/AcademicSubnav";
import { AdmissionCtaBanner } from "@/components/ui/AdmissionCtaBanner";
import { RepresentativeImageBadge } from "@/components/ui/RepresentativeImageBadge";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Academics | Primary, Secondary, IIT-JEE Foundation & Junior College",
  description:
    "Explore Primary Education, Secondary Education, IIT-JEE Foundation Coaching and Jnana Bharathi Junior College (MPC, BiPC, CEC, MEC) at Jnana Bharathi Institutions, Kalyandurg.",
  path: "/academics",
});

export default function AcademicsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Academic Excellence"
        title="Structured Learning from Primary to Junior College"
        description="Combining strong academic foundations with IIT-JEE Foundation coaching, Intermediate courses (MPC, BiPC, CEC, MEC), digital classrooms and practical skill development."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Academics", href: "/academics" },
        ]}
      />

      <AcademicSubnav />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Academic Pathways"
            title="Four Pillars of Academic Formation"
            description="Every stage is designed to nurture conceptual clarity, analytical confidence, discipline and genuine curiosity."
          />

          <div className="mt-12 space-y-12">
            {academicProgrammes.map((prog, index) => {
              const reversed = index % 2 === 1;
              const isPlaceholder = prog.isRepresentativePlaceholder !== false;
              return (
                <article
                  key={prog.id}
                  id={prog.id}
                  className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-ivory-50 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 scroll-mt-28"
                >
                  <div
                    className={`relative overflow-hidden rounded-xl border border-slate-200 lg:col-span-5 ${
                      isPlaceholder ? "bg-navy-900" : "bg-white p-2"
                    } ${reversed ? "lg:order-2" : ""}`}
                  >
                    <img
                      src={prog.image}
                      alt={prog.imageAlt}
                      loading="lazy"
                      className={`aspect-[16/10] w-full ${
                        isPlaceholder ? "object-cover" : "object-contain"
                      }`}
                    />
                    {isPlaceholder && (
                      <div className="absolute bottom-3 left-3">
                        <RepresentativeImageBadge />
                      </div>
                    )}
                  </div>

                  <div
                    className={`lg:col-span-7 ${reversed ? "lg:order-1" : ""}`}
                  >
                    <span className="inline-block rounded-full bg-gold-500/20 px-3 py-1 text-xs font-semibold text-navy-900">
                      {prog.shortTag}
                    </span>
                    <h2 className="mt-3 font-serif text-2xl font-bold text-navy-900 sm:text-3xl">
                      {prog.title}
                    </h2>
                    <p className="mt-3 text-sm font-medium text-royal-600 sm:text-base">
                      {prog.summary}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {prog.details}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {prog.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs font-medium text-navy-900 sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-royal-600"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {prog.href !== `/academics#${prog.id}` && (
                      <div className="mt-6">
                        <Link
                          href={prog.href}
                          className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal-600"
                        >
                          <span>Dedicated Programme Page</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skill Development Integration */}
      <section className="border-t border-slate-200 bg-ice-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Integrated Skill Development"
            title="Spoken English, Abacus, Vedic Mathematics & Practical Learning"
            description="Alongside core academic subjects, students build communication fluency, numerical speed and creative expression."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillProgrammes.map((skill) => (
              <div
                key={skill.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
              >
                <p className="text-[11px] font-semibold tracking-wider text-royal-600 uppercase">
                  {skill.focus}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-bold text-navy-900">
                  {skill.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCtaBanner />
    </>
  );
}
