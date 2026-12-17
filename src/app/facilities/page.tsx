import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { FacilitiesExplorer } from "@/components/facilities/FacilitiesExplorer";
import { AdmissionCtaBanner } from "@/components/ui/AdmissionCtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Campus Facilities | Digital Classrooms, Hostel, Transport & NCC",
  description:
    "Explore Digital Classrooms, Library, IIT Foundation online exams, Sports, NCC Training, Creative Arts, Assembly, Cultural Events and Transportation facilities at Jnana Bharathi Institutions, Kalyandurg.",
  path: "/facilities",
  keywords: [
    "Schools with Hostel Facilities in Kalyandurg",
    "NCC School in Kalyandurg",
  ],
});

export default function FacilitiesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Campus Facilities"
        title="An Environment Designed for Excellence"
        description="Explore academic technology spaces, library resources, residential hostel support, transportation, NCC training, sports and creative arts facilities."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Facilities", href: "/facilities" },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FacilitiesExplorer />
        </div>
      </section>

      <AdmissionCtaBanner />
    </>
  );
}
