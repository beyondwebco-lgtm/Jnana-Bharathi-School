import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Code2,
  Monitor,
  Presentation,
  Touchpad,
} from "lucide-react";
import { technologyInitiatives } from "@/data/academics";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { RepresentativeImageBadge } from "@/components/ui/RepresentativeImageBadge";

const techIcons = {
  bot: Bot,
  "brain-circuit": BrainCircuit,
  "code-2": Code2,
  monitor: Monitor,
  presentation: Presentation,
  touchpad: Touchpad,
};

export function TechnologySection() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 text-white sm:py-20 lg:py-24">
      <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-65" />
      <div
        className="pointer-events-none absolute -top-28 -right-28 h-96 w-96 rounded-full bg-royal-600/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Technology and Innovation"
              title="Preparing Students for the Future"
              description="Integrating modern educational technology with foundational academics so students gain hands-on exposure to digital classrooms, coding, robotics and emerging fields."
              theme="dark"
            />
          </div>
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-gold-500/35 bg-navy-950 shadow-xl">
              <img
                src="/images/academics/hero-innovation.webp"
                alt="Representative visual of Robotics, AI, Coding and Digital Classrooms — official school photograph pending"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="absolute bottom-3 left-3">
                <RepresentativeImageBadge />
              </div>
            </div>
          </Reveal>
        </div>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {technologyInitiatives.map((item) => {
            const Icon = techIcons[item.iconName];
            return (
              <StaggerItem key={item.id}>
                <div className="group flex h-full flex-col rounded-2xl border border-white/12 bg-navy-800/65 p-6 backdrop-blur-xs transition-all hover:border-gold-400/60 hover:bg-navy-800">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-500/35 bg-navy-950 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <div className="mt-10 flex justify-start">
          <Link
            href="/academics/technology"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
          >
            <span>Explore Robotics, AI & Coding</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
