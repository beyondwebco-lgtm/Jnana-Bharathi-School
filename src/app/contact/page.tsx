import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/PageBanner";
import { ContactLocationSection } from "@/components/contact/ContactLocationSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | Jnana Bharathi Institutions, Kalyandurg",
  description:
    "Contact Jnana Bharathi Institutions at Dodagatta Road, Kalyandurg, Anantapur District, Andhra Pradesh – 515761. View directions and prepare an admission enquiry.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contact & Campus Visit"
        title="Connect With Jnana Bharathi Institutions"
        description="Visit our campus on Dodagatta Road, Kalyandurg, or prepare an admission enquiry using our form below."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Contact Us", href: "/contact" },
        ]}
      />

      <section className="bg-ice-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ContactLocationSection />
        </div>
      </section>
    </>
  );
}
