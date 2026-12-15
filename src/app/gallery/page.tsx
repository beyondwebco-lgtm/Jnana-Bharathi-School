import React from "react";
import type { Metadata } from "next";
import { Info } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { GallerySectionClient } from "@/components/gallery/GallerySectionClient";
import { AdmissionCtaBanner } from "@/components/ui/AdmissionCtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "School Gallery | Campus, Classrooms, Robotics, NCC & Sports",
  description:
    "Browse the Jnana Bharathi Institutions gallery across School Campus, Classrooms, Computer Education, Robotics & AI, NCC Activities, Sports, Creative Arts, Library, Hostel and Transportation.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Visual Showcase"
        title="Discover Life at Jnana Bharathi"
        description="Filter across twelve institutional categories with full-screen previews and mobile swipe support."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Gallery", href: "/gallery" },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-slate-200 bg-ice-50 p-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-royal-600"
              aria-hidden="true"
            />
            <p>
              The visuals displayed below are clearly labelled representative
              illustrations created for layout preview and will be replaced
              with authentic photographs from Jnana Bharathi Institutions once
              supplied by the school.
            </p>
          </div>

          <GallerySectionClient />
        </div>
      </section>

      <AdmissionCtaBanner />
    </>
  );
}
