import React from "react";
import type { Metadata } from "next";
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

      <VisionMissionSection />
      <AdmissionCtaBanner />
    </>
  );
}
