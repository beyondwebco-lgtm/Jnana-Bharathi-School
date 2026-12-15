import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { aboutPillars } from "@/data/home";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RepresentativeImageBadge } from "@/components/ui/RepresentativeImageBadge";

export function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Asymmetric Photography Column */}
          <Reveal direction="right" className="relative lg:col-span-6">
            <div className="relative">
              {/* Decorative Gold Frame Offset */}
              <div
                className="pointer-events-none absolute -top-4 -left-4 hidden h-3/4 w-3/4 rounded-2xl border-2 border-gold-500/45 sm:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 shadow-xl">
                <img
                  src="/images/campus/about-campus.webp"
                  alt="Representative architectural visual of Jnana Bharathi Institutions — official school photograph pending"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <RepresentativeImageBadge />
                </div>
              </div>

              {/* Decorative Heritage Badge */}
              <div className="mt-4 inline-flex items-center gap-3 rounded-xl border border-gold-500/50 bg-navy-900 px-5 py-4 text-white shadow-lg sm:absolute sm:-right-4 sm:-bottom-6 sm:mt-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gold-500 font-serif text-lg font-bold text-navy-950">
                  36+
                </div>
                <div>
                  <p className="font-serif text-sm font-bold text-white sm:text-base">
                    36+ Years of Educational Legacy
                  </p>
                  <p className="text-xs text-gold-400">
                    Established {siteConfig.established} • Kalyandurg
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Editorial Content Column */}
          <Reveal direction="left" className="lg:col-span-6">
            <SectionHeading
              eyebrow="About Our Institution"
              title="A Legacy of Excellence Since 1990"
            />

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-charcoal-900/85 sm:text-base">
              {siteConfig.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {aboutPillars.map((pillar) => (
                <div
                  key={pillar}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-ice-50/75 px-3.5 py-2.5 text-sm font-medium text-navy-900"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-royal-600"
                    aria-hidden="true"
                  />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-royal-600"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
