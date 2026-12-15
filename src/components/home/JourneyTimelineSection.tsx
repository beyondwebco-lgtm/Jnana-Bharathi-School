import React from "react";
import { educationalJourney } from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function JourneyTimelineSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Educational Journey"
          title="More Than Three Decades of Educational Excellence"
          description="From our founding in June 1990 in Kalyandurg to modern digital classrooms, robotics and artificial intelligence today."
          align="center"
        />

        <div className="relative mx-auto mt-14 max-w-4xl">
          {/* Vertical Gold Connecting Line */}
          <div
            className="absolute top-2 bottom-2 left-5 w-0.5 bg-gradient-to-b from-gold-500 via-gold-400 to-navy-900/20 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {educationalJourney.map((milestone, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <Reveal
                  key={milestone.id}
                  delay={idx * 0.1}
                  className="relative flex flex-col pl-14 md:flex-row md:items-center md:justify-between md:pl-0"
                >
                  {/* Gold Node Marker */}
                  <div
                    className="absolute top-2 left-2.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-gold-500 bg-navy-900 shadow-sm md:left-1/2 md:-translate-x-1/2"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-gold-400" />
                  </div>

                  <div
                    className={`md:w-[45%] ${
                      isLeft ? "md:text-right md:pr-4" : "md:order-2 md:pl-4"
                    }`}
                  >
                    <div className="rounded-2xl border border-slate-200 bg-ivory-50 p-6 shadow-xs transition-colors hover:border-gold-500/60 hover:bg-white">
                      <span className="inline-block rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-gold-400">
                        {milestone.period}
                      </span>
                      <h3 className="mt-3 font-serif text-xl font-bold text-navy-900">
                        {milestone.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  <div className="hidden md:block md:w-[45%]" aria-hidden="true" />
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
