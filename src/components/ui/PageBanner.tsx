import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { getBreadcrumbStructuredData, type BreadcrumbNode } from "@/lib/seo";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbNode[];
}

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageBannerProps) {
  const breadcrumbSchema = getBreadcrumbStructuredData(breadcrumbs);

  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 text-white sm:py-20 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-50" />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-royal-600/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500/80 via-gold-400 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300 sm:text-sm">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={crumb.href} className="inline-flex items-center gap-2">
                  {index > 0 && (
                    <ChevronRight
                      className="h-3.5 w-3.5 text-gold-400"
                      aria-hidden="true"
                    />
                  )}
                  {isLast ? (
                    <span className="text-gold-400" aria-current="page">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                    >
                      {index === 0 && (
                        <Home className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{crumb.name}</span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
            <span className="h-[1.5px] w-6 bg-gold-500" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
