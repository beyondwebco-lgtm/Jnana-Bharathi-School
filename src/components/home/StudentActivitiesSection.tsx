import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Flag,
  Medal,
  Palette,
  Shield,
  Users,
} from "lucide-react";
import { studentActivitiesHighlights } from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { RepresentativeImageBadge } from "@/components/ui/RepresentativeImageBadge";

const activityIcons = [Shield, Medal, Palette, Compass, Flag, Users];

export function StudentActivitiesSection() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        aria-hidden="true"
      >
        <img
          src="/images/campus/hero-student-life.webp"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950/92 via-navy-950/88 to-navy-950/95"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="NCC, Sports & Student Activities"
              title="Building Confidence, Character and Leadership"
              description="Education at Jnana Bharathi Institutions extends beyond textbooks—cultivating discipline, resilience, teamwork, creativity and leadership through structured co-curricular programmes."
              theme="dark"
            />

            <StaggerContainer className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {studentActivitiesHighlights.map((item, idx) => {
                const Icon = activityIcons[idx % activityIcons.length];
                return (
                  <StaggerItem key={item}>
                    <div className="flex items-start gap-3.5 rounded-xl border border-white/12 bg-navy-900/80 p-4 backdrop-blur-xs transition-colors hover:border-gold-400/50">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-500/15 text-gold-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-sm font-medium leading-snug text-white">
                        {item}
                      </span>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            <div className="mt-8">
              <Link
                href="/student-life"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
              >
                <span>Explore Student Life</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <Reveal direction="left" className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 overflow-hidden rounded-2xl border border-gold-500/35 bg-navy-900 relative">
                <img
                  src="/images/facilities/ncc.webp"
                  alt="Representative visual of NCC Training for Boys and Girls — official school photograph pending"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="absolute bottom-3 left-3">
                  <RepresentativeImageBadge />
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-navy-900 relative">
                <img
                  src="/images/facilities/sports.webp"
                  alt="Representative visual of Sports and Physical Education — official school photograph pending"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-navy-900 relative">
                <img
                  src="/images/facilities/educational-tours.webp"
                  alt="Representative visual of Educational Tours — official school photograph pending"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
