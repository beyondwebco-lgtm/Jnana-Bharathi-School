import React from "react";
import type { Metadata } from "next";
import {
  Compass,
  Flag,
  Medal,
  Palette,
  Shield,
  Users,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AdmissionCtaBanner } from "@/components/ui/AdmissionCtaBanner";
import { RepresentativeImageBadge } from "@/components/ui/RepresentativeImageBadge";

export const metadata: Metadata = buildPageMetadata({
  title: "Student Life | NCC, Sports, Creative Arts & Educational Tours",
  description:
    "Discover holistic student life at Jnana Bharathi School, Kalyandurg—including NCC training for boys and girls, sports and physical education, drawing, creative arts and educational tours.",
  path: "/student-life",
  keywords: ["NCC School in Kalyandurg"],
});

const lifePillars = [
  {
    title: "NCC Training for Boys and Girls",
    description:
      "NCC participation builds self-discipline, civic awareness, leadership qualities and pride in teamwork for both boys and girls.",
    image: "/images/facilities/ncc.webp",
    imageAlt:
      "NCC cadets marching during NCC training at Jnana Bharathi School, Kalyandurg",
    isRepresentativePlaceholder: false,
    icon: Shield,
  },
  {
    title: "Sports and Physical Education",
    description:
      "Structured sports and physical education promote physical fitness, stamina, fair play, discipline and collective spirit.",
    image: "/images/facilities/sports.webp",
    imageAlt:
      "Students playing cricket and volleyball at Jnana Bharathi School, Kalyandurg",
    isRepresentativePlaceholder: false,
    icon: Medal,
  },
  {
    title: "Drawing and Creative Arts",
    description:
      "Creative arts sessions encourage students to express imagination, visual observation and originality with confidence.",
    image: "/images/facilities/creative-arts.webp",
    imageAlt:
      "Students painting and sketching in the Drawing and Creative Arts session at Jnana Bharathi School, Kalyandurg",
    isRepresentativePlaceholder: false,
    icon: Palette,
  },
  {
    title: "Educational Tours",
    description:
      "Organized educational tours provide meaningful learning experiences beyond classroom walls through observation and discovery.",
    image: "/images/facilities/educational-tours.webp",
    imageAlt:
      "Students and teacher on an educational heritage tour at Jnana Bharathi School",
    isRepresentativePlaceholder: false,
    icon: Compass,
  },
];

const coCurricularValues = [
  {
    title: "Extracurricular Activities",
    detail:
      "Balanced opportunities that help students discover varied interests alongside classroom academics.",
    icon: Flag,
  },
  {
    title: "Teamwork and Leadership Development",
    detail:
      "Collaborative activities, NCC drills and group games that build mutual respect and leadership responsibility.",
    icon: Users,
  },
];

export default function StudentLifePage() {
  return (
    <>
      <PageBanner
        eyebrow="Holistic Development"
        title="Building Confidence, Character and Leadership"
        description="Beyond strong academics, student life at Jnana Bharathi Institutions nurtures discipline, physical fitness, creative expression and teamwork."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Student Life", href: "/student-life" },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Life Beyond the Classroom"
            title="Co-Curricular Pillars of Growth"
            description="Every student is encouraged to participate in activities that strengthen body, mind and character."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {lifePillars.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-ivory-50 shadow-xs"
                >
                  <div className="relative aspect-[16/10] bg-navy-900">
                    <img
                      src={item.image}
                      alt={
                        "imageAlt" in item && item.imageAlt
                          ? item.imageAlt
                          : `Representative visual of ${item.title} — official school photograph pending`
                      }
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    {("isRepresentativePlaceholder" in item
                      ? item.isRepresentativePlaceholder !== false
                      : true) && (
                      <div className="absolute bottom-3 left-3">
                        <RepresentativeImageBadge />
                      </div>
                    )}
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h2 className="font-serif text-xl font-bold text-navy-900 sm:text-2xl">
                        {item.title}
                      </h2>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {coCurricularValues.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="flex items-start gap-4 rounded-2xl border border-gold-500/40 bg-navy-900 p-7 text-white"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {val.detail}
                    </p>
                  </div>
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
