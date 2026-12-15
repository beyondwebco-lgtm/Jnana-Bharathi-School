import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export function AdmissionCtaBanner() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 text-white sm:py-20">
      <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gold-500/30 bg-navy-800/70 p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
              Jnana Bharathi Institutions • Est. June 1990
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
              Give Your Child the Foundation for a Brighter Future.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Discover an educational environment that encourages academic
              excellence, confidence, creativity, discipline and all-round
              development.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link
              href="/admissions"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-6 py-3.5 text-sm font-semibold text-navy-900 shadow-sm transition-all hover:bg-gold-400"
            >
              <span>Enquire About Admissions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-gold-400 hover:bg-white/10"
            >
              <MapPin className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <span>Visit Our Campus</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
