import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactLocationSection } from "@/components/contact/ContactLocationSection";

export function HomeContactSection() {
  return (
    <section
      id="contact-location"
      className="bg-ice-50/60 py-16 sm:py-20 lg:py-24 border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact & Location"
          title="Connect With Jnana Bharathi Institutions"
          description="Visit our campus on Dodagatta Road, Kalyandurg, or prepare an admission enquiry for your child."
          align="center"
        />

        <div className="mt-12">
          <ContactLocationSection />
        </div>
      </div>
    </section>
  );
}
