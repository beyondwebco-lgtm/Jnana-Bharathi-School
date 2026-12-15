import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { aboutPillars, educationalJourney } from "@/data/home";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VisionMissionSection } from "@/components/home/VisionMissionSection";
import { AdmissionCtaBanner } from "@/components/ui/AdmissionCtaBanner";
import { RepresentativeImageBadge } from "@/components/ui/RepresentativeImageBadge";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | 36+ Years of Educational Excellence Since 1990",
  description:
    "Learn about Jnana Bharathi Institutions in Kalyandurg, Andhra Pradesh—established in June 1990 with over 36 years of commitment to quality education, discipline and holistic student development.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Jnana Bharathi Institutions"
        title="More Than Three Decades of Educational Excellence"
        description="Established in June 1990 on Dodagatta Road, Kalyandurg, Jnana Bharathi Institutions is committed to academic excellence, discipline, modern learning and holistic student development."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About Us", href: "/about" },
        ]}
      />

      {/* Institutional Heritage */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Story Since June 1990"
                title="Rooted in Values, Built for Tomorrow"
              />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-charcoal-900/85 sm:text-base">
                {siteConfig.aboutParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {aboutPillars.map((pillar) => (
                  <div
                    key={pillar}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-ice-50/70 px-4 py-3 text-sm font-semibold text-navy-900"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-royal-600"
                      aria-hidden="true"
                    />
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 shadow-lg">
                <img
                  src="/images/campus/school-entrance.webp"
                  alt="Representative architectural visual of Jnana Bharathi School Entrance — official photograph pending"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute bottom-3 left-3">
                  <RepresentativeImageBadge />
                </div>
              </div>

              <div className="rounded-2xl border border-gold-500/40 bg-navy-900 p-6 text-white">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-400"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-serif text-lg font-bold text-white">
                      Campus Location
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="border-y border-slate-200 bg-ice-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Institutional Milestones"
            title="1990 – 2026: A Journey of Trust and Progress"
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {educationalJourney.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs"
              >
                <span className="inline-block rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-gold-400">
                  {item.period}
                </span>
                <h3 className="mt-4 font-serif text-xl font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/academics"
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-royal-600"
            >
              <span>Explore Academic Programmes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/management"
              className="inline-flex items-center gap-2 rounded-lg border border-navy-900 bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-ice-50"
            >
              <span>Meet Our Leadership</span>
            </Link>
          </div>
        </div>
      </section>

      <VisionMissionSection />
      <AdmissionCtaBanner />
    </>
  );
}
