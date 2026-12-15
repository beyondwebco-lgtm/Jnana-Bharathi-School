import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions | Jnana Bharathi Institutions",
  description:
    "Terms and Conditions governing use of the Jnana Bharathi Institutions website.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal Information"
        title="Terms and Conditions"
        description="Guidelines and disclaimers for using the Jnana Bharathi Institutions website."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Terms and Conditions", href: "/terms-and-conditions" },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-charcoal-900 sm:px-6 sm:text-base">
          <div>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              1. Informational Purpose
            </h2>
            <p className="mt-3 text-slate-600">
              Content published on this website provides general institutional
              information about {siteConfig.institutionName} ({siteConfig.schoolName}),
              located at {siteConfig.address.full}
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              2. Admissions & Programmes
            </h2>
            <p className="mt-3 text-slate-600">
              Submitting or preparing an admission enquiry does not constitute
              confirmation of admission. All admissions, academic tracks,
              hostel accommodations and transportation arrangements are subject
              to official school administration policies and verification at the
              campus office.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              3. Intellectual Property & Visual Placeholders
            </h2>
            <p className="mt-3 text-slate-600">
              All institutional branding, text and layout assets belong to{" "}
              {siteConfig.institutionName}. Any images marked as representative
              visuals are placeholders awaiting official school photography.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              4. Questions
            </h2>
            <p className="mt-3 text-slate-600">
              Please reach out to the school office via our{" "}
              <Link
                href="/contact"
                className="font-semibold text-royal-600 underline underline-offset-4 hover:text-navy-900"
              >
                Contact Us
              </Link>{" "}
              page for official clarification.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
