import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { PageBanner } from "@/components/ui/PageBanner";
import { AdmissionEnquiryForm } from "@/components/forms/AdmissionEnquiryForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Admissions Enquiry | Jnana Bharathi School, Kalyandurg",
  description:
    "Submit an admission enquiry for Primary Education, Secondary Education, IIT-JEE Foundation, Hostel or Transportation at Jnana Bharathi Institutions, Kalyandurg.",
  path: "/admissions",
});

const admissionHighlights = [
  "36+ Years of Educational Experience (Est. June 1990)",
  "Primary to Secondary Education",
  "IIT-JEE Foundation & SLRC Enrichment",
  "Digital Classrooms, Robotics, AI & Coding",
  "NCC for Boys and Girls & Sports",
  "Optional Hostel & Transportation Facilities",
];

export default function AdmissionsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Admissions"
        title="Enquire About Admissions at Jnana Bharathi"
        description="We welcome parents and guardians to learn about our academic programmes, campus facilities and admission process in Kalyandurg."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Admissions", href: "/admissions" },
        ]}
      />

      <section className="bg-ice-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <p className="text-xs font-semibold tracking-[0.18em] text-royal-600 uppercase">
                  Why Parents Trust Us
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold text-navy-900">
                  A Supportive Foundation for Every Learner
                </h2>
                <ul className="mt-5 space-y-3">
                  {admissionHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-charcoal-900"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-royal-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-gold-500/40 bg-navy-900 p-6 text-white sm:p-8">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-400"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-lg font-bold">
                      Campus Admissions Office
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {siteConfig.address.full}
                    </p>
                    <Link
                      href="/contact"
                      className="mt-4 inline-block text-xs font-semibold text-gold-400 underline underline-offset-4 hover:text-gold-300"
                    >
                      View Campus Directions & Contact Details
                    </Link>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-relaxed text-slate-600">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-royal-600"
                  aria-hidden="true"
                />
                <p>
                  This static admission enquiry form prepares a WhatsApp
                  message in your browser and does not store student or parent
                  information on any server or database.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AdmissionEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
