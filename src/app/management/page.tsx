import React from "react";
import type { Metadata } from "next";
import { Info } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { ManagementSection } from "@/components/home/ManagementSection";
import { VisionMissionSection } from "@/components/home/VisionMissionSection";
import { AdmissionCtaBanner } from "@/components/ui/AdmissionCtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Management & Leadership | Jnana Bharathi Institutions",
  description:
    "Meet the management and academic leadership guiding Jnana Bharathi Institutions in Kalyandurg, Andhra Pradesh.",
  path: "/management",
});

export default function ManagementPage() {
  return (
    <>
      <PageBanner
        eyebrow="Institutional Leadership"
        title="Guided by Experience. Inspired by Excellence."
        description="Meet the dedicated management and academic leadership overseeing Jnana Bharathi Institutions in Kalyandurg."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Management", href: "/management" },
        ]}
      />

      <ManagementSection showViewAllLink={false} />

      <section className="bg-white py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-ice-50/75 p-5 text-xs leading-relaxed text-slate-600 sm:text-sm">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-royal-600"
              aria-hidden="true"
            />
            <p>
              Individual leadership photographs will be added upon receipt of
              official school portraits. Only verified names and institutional
              designations are presented above.
            </p>
          </div>
        </div>
      </section>

      <VisionMissionSection />
      <AdmissionCtaBanner />
    </>
  );
}
