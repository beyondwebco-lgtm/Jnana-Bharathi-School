import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Brain, Calculator, CheckCircle2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AcademicSubnav } from "@/components/academics/AcademicSubnav";
import { AdmissionCtaBanner } from "@/components/ui/AdmissionCtaBanner";
import { RepresentativeImageBadge } from "@/components/ui/RepresentativeImageBadge";

export const metadata: Metadata = buildPageMetadata({
  title: "IIT-JEE Foundation Coaching | Jnana Bharathi School Kalyandurg",
  description:
    "IIT-JEE Foundation Coaching at Jnana Bharathi Institutions, Kalyandurg—strengthening conceptual understanding, mathematical skills, scientific thinking and problem-solving abilities.",
  path: "/academics/iit-jee-foundation",
  keywords: ["IIT-JEE Foundation School in Kalyandurg"],
});

const foundationPillars = [
  {
    title: "Conceptual Understanding",
    description:
      "Encouraging students to understand the underlying principles of Mathematics and Science rather than relying on memorization.",
    icon: BookOpen,
  },
  {
    title: "Mathematical & Analytical Agility",
    description:
      "Reinforcing quantitative thinking through structured practice, logical reasoning and Vedic Mathematics techniques.",
    icon: Calculator,
  },
  {
    title: "Scientific Thinking & Problem Solving",
    description:
      "Developing methodical step-by-step analysis so learners approach unfamiliar problems with clarity and confidence.",
    icon: Brain,
  },
];

export default function IitJeeFoundationPage() {
  return (
    <>
      <PageBanner
        eyebrow="IIT-JEE Foundation Programme"
        title="Strengthening Conceptual Foundations for Competitive Readiness"
        description="Integrated school-level foundation coaching focused on conceptual depth, mathematical reasoning, scientific thinking and analytical problem-solving."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Academics", href: "/academics" },
          {
            name: "IIT-JEE Foundation",
            href: "/academics/iit-jee-foundation",
          },
        ]}
      />

      <AcademicSubnav />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Programme Overview"
                title="Building Clarity in Mathematics and Science"
                description="Strengthening conceptual understanding, mathematical skills, scientific thinking and problem-solving abilities."
              />

              <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                The IIT-JEE Foundation programme at Jnana Bharathi Institutions
                supports students in developing rigorous analytical habits
                alongside their regular school curriculum. By focusing on core
                concepts early, learners gain the confidence needed for higher
                secondary studies and competitive academic pathways.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Strong conceptual foundation in Mathematics and Science",
                  "Structured problem-solving exercises and guided reinforcement",
                  "Integration with Digital Classrooms, Vedic Maths and SLRC support",
                  "Balanced approach preserving holistic school and co-curricular life",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-navy-900"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-royal-600"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
                >
                  <span>Enquire About Foundation Track</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 shadow-lg">
                <img
                  src="/images/academics/iit-jee-foundation.webp"
                  alt="Representative visual of IIT-JEE Foundation Coaching — official school photograph pending"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute bottom-3 left-3">
                  <RepresentativeImageBadge />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {foundationPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-ivory-50 p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-bold text-navy-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AdmissionCtaBanner />
    </>
  );
}
