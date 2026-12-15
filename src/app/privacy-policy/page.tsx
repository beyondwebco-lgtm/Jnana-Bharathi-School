import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Jnana Bharathi Institutions",
  description:
    "Privacy Policy for the Jnana Bharathi Institutions static informational website in Kalyandurg, Andhra Pradesh.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal Information"
        title="Privacy Policy"
        description="How Jnana Bharathi Institutions handles information on this static informational website."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Privacy Policy", href: "/privacy-policy" },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-charcoal-900 sm:px-6 sm:text-base">
          <div>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              1. Static Informational Website
            </h2>
            <p className="mt-3 text-slate-600">
              This website for {siteConfig.institutionName} ({siteConfig.schoolName})
              is a static informational portal. We do not operate user accounts,
              authentication portals, tracking cookies or backend databases on
              this website.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              2. Admission Enquiry Form
            </h2>
            <p className="mt-3 text-slate-600">
              Information entered into the Admission Enquiry Form (such as
              student name, parent or guardian name, mobile number, optional
              email address and academic preferences) is validated locally in
              your web browser solely to prepare a WhatsApp enquiry message for
              the school office once the official WhatsApp number is configured.
              No personal details are transmitted to or stored in a website
              database.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              3. External Links
            </h2>
            <p className="mt-3 text-slate-600">
              Links to third-party services such as Google Maps or WhatsApp
              leave this website and are governed by the respective third-party
              privacy policies.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              4. Institutional Contact
            </h2>
            <p className="mt-3 text-slate-600">
              For privacy questions or official records, please contact the
              school office directly at {siteConfig.address.full}
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-block font-semibold text-royal-600 underline underline-offset-4 hover:text-navy-900"
            >
              Visit Contact Us Page
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
