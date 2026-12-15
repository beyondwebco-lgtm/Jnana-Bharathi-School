import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GallerySectionClient } from "@/components/gallery/GallerySectionClient";

export function HomeGallerySection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="School Gallery"
            title="Discover Life at Jnana Bharathi"
            description="Explore campus spaces, digital classrooms, technology labs, NCC activities, sports, creative arts and residential facilities. Representative illustrations shown while official school photographs are being compiled."
          />
          <Link
            href="/gallery"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-royal-600 transition-colors hover:text-navy-900"
          >
            <span>Open Full Gallery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10">
          <GallerySectionClient initialLimit={9} />
        </div>
      </div>
    </section>
  );
}
