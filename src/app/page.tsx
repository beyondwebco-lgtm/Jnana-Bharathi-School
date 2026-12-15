import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/home/HeroSection";
import { HighlightsStrip } from "@/components/home/HighlightsStrip";
import { AboutSection } from "@/components/home/AboutSection";
import { AcademicProgrammesSection } from "@/components/home/AcademicProgrammesSection";
import { TechnologySection } from "@/components/home/TechnologySection";
import { SkillDevelopmentSection } from "@/components/home/SkillDevelopmentSection";
import { FacilitiesAsymmetricSection } from "@/components/home/FacilitiesAsymmetricSection";
import { StudentActivitiesSection } from "@/components/home/StudentActivitiesSection";
import { VisionMissionSection } from "@/components/home/VisionMissionSection";
import { ManagementSection } from "@/components/home/ManagementSection";
import { JourneyTimelineSection } from "@/components/home/JourneyTimelineSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { HomeGallerySection } from "@/components/home/HomeGallerySection";
import { AdmissionCtaBanner } from "@/components/ui/AdmissionCtaBanner";
import { HomeContactSection } from "@/components/home/HomeContactSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Jnana Bharathi School Kalyandurg | Educational Excellence Since 1990",
  description:
    "Jnana Bharathi Institutions, Kalyandurg, provides quality education since 1990, IIT-JEE Foundation coaching, digital classrooms, robotics, AI, NCC, hostel and transportation facilities.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HighlightsStrip />
      <AboutSection />
      <AcademicProgrammesSection />
      <TechnologySection />
      <SkillDevelopmentSection />
      <FacilitiesAsymmetricSection />
      <StudentActivitiesSection />
      <VisionMissionSection />
      <ManagementSection />
      <JourneyTimelineSection />
      <WhyChooseSection />
      <HomeGallerySection />
      <AdmissionCtaBanner />
      <HomeContactSection />
    </>
  );
}
