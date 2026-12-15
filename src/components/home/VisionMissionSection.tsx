import React from "react";
import { Compass, Eye, Info } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function VisionMissionSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Guiding Purpose"
          title="Our Vision and Mission"
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <Reveal direction="right">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-ivory-50 p-8 shadow-xs sm:p-10">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                  <Eye className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-navy-900">
                  Our Vision
                </h3>
                <div className="mt-3 h-0.5 w-14 bg-gold-500" aria-hidden="true" />
                <p className="mt-5 text-base leading-relaxed text-charcoal-900 sm:text-lg">
                  {siteConfig.vision.statement}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-gold-500/35 bg-navy-900 p-8 text-white shadow-sm sm:p-10">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-white">
                  Our Mission
                </h3>
                <div className="mt-3 h-0.5 w-14 bg-gold-500" aria-hidden="true" />
                <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
                  {siteConfig.mission.statement}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mx-auto mt-6 flex max-w-2xl items-center justify-center gap-2 text-center text-xs text-slate-500">
          <Info className="h-4 w-4 shrink-0 text-royal-600" aria-hidden="true" />
          <span>
            These are proposed website statements and should be approved by the
            school management before final publication.
          </span>
        </p>
      </div>
    </section>
  );
}
