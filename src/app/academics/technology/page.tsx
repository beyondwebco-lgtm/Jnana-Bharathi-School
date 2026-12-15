import React from "react";
import type { Metadata } from "next";
import {
  Bot,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Monitor,
  Presentation,
  Touchpad,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { technologyInitiatives } from "@/data/academics";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AcademicSubnav } from "@/components/academics/AcademicSubnav";
import { AdmissionCtaBanner } from "@/components/ui/AdmissionCtaBanner";
import { RepresentativeImageBadge } from "@/components/ui/RepresentativeImageBadge";

export const metadata: Metadata = buildPageMetadata({
  title: "Robotics, AI, Coding & Digital Classrooms | Jnana Bharathi School",
  description:
    "Explore Robotics, Artificial Intelligence, Coding, Computer Education, Digital Classrooms and Interactive Panels at Jnana Bharathi Institutions, Kalyandurg.",
  path: "/academics/technology",
  keywords: [
    "Robotics and AI Education in Kalyandurg",
    "Digital Classroom Schools in Kalyandurg",
  ],
});

const iconMap = {
  bot: Bot,
  "brain-circuit": BrainCircuit,
  "code-2": Code2,
  monitor: Monitor,
  presentation: Presentation,
  touchpad: Touchpad,
};

export default function TechnologyAcademicsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Technology & Innovation"
        title="Robotics, Artificial Intelligence, Coding & Digital Classrooms"
        description="Preparing students in Kalyandurg for an evolving technological world through interactive classroom panels, computer education, coding and emerging technologies."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Academics", href: "/academics" },
          { name: "Robotics, AI and Coding", href: "/academics/technology" },
        ]}
      />

      <AcademicSubnav />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Future-Ready Learning"
                title="Where Core Academics Meet Practical Innovation"
                description="Modern learning requires both strong academic fundamentals and fluency with digital tools, logical thinking and emerging technology."
              />
            </div>
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 shadow-lg">
                <img
                  src="/images/facilities/robotics-ai-coding.webp"
                  alt="Representative visual of Robotics, AI and Coding education — official school photograph pending"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="absolute bottom-3 left-3">
                  <RepresentativeImageBadge />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {technologyInitiatives.map((tech) => {
              const Icon = iconMap[tech.iconName];
              return (
                <article
                  key={tech.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-ivory-50 p-7 transition-all hover:border-gold-500/60 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 font-serif text-2xl font-bold text-navy-900">
                    {tech.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {tech.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4">
                    {tech.learningOutcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2 text-xs font-medium text-navy-900"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal-600"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <AdmissionCtaBanner />
    </>
  );
}
