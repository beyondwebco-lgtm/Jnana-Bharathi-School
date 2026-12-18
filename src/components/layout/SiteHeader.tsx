"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Calendar,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { SchoolCrest } from "@/components/ui/SchoolCrest";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-300 ${
        scrolled ? "shadow-lg shadow-navy-900/10" : ""
      }`}
    >
      {/* Top Information Bar */}
      <div className="bg-navy-950 text-[11px] sm:text-xs text-slate-200 border-b border-gold-500/20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-3 py-1.5 sm:px-6 sm:py-2 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-5">
            <span className="inline-flex items-center gap-1.5 text-gold-400 font-medium">
              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Established in {siteConfig.established}</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Award
                className="h-3.5 w-3.5 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <span>
                {siteConfig.experienceYears} Years of Educational Excellence
              </span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <span>Kalyandurg, AP</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-5">
            {siteConfig.contact.phoneDisplay && siteConfig.contact.phoneHref && (
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-400"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
            )}
            {siteConfig.contact.secondaryPhoneDisplay &&
              siteConfig.contact.secondaryPhoneHref && (
                <a
                  href={siteConfig.contact.secondaryPhoneHref}
                  className="hidden lg:inline-flex items-center gap-1.5 transition-colors hover:text-gold-400"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-hidden="true" />
                  <span>{siteConfig.contact.secondaryPhoneDisplay}</span>
                </a>
              )}
            {siteConfig.contact.email && (
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-400"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
            )}
            {!siteConfig.contact.phoneDisplay && !siteConfig.contact.email && (
              <Link
                href="/contact"
                className="hidden sm:inline text-slate-300 transition-colors hover:text-gold-400"
              >
                Dodagatta Road, Kalyandurg – 515761
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-18 sm:gap-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 sm:gap-3 group"
            aria-label={`${siteConfig.schoolName} — Home`}
          >
            <SchoolCrest
              size={44}
              fluid
              variant="light"
              className="h-9 w-9 sm:h-11 sm:w-11 lg:h-10 lg:w-10 xl:h-11 xl:w-11"
            />
            <div className="min-w-0 leading-tight">
              <span className="block truncate font-serif text-base font-bold tracking-tight text-navy-900 sm:text-lg lg:text-[17px] xl:text-xl">
                {siteConfig.schoolName}
              </span>
              <span className="block truncate text-[10px] font-medium tracking-[0.08em] text-slate-500 uppercase sm:text-[11px] sm:tracking-[0.12em]">
                {siteConfig.institutionName}
              </span>
            </div>
          </Link>

          {/* Desktop Single-Line Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-0.5 2xl:gap-1"
          >
            {siteConfig.mainNav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap rounded-md px-2.5 py-2 2xl:px-3 font-[family-name:var(--font-inter)] text-[13px] 2xl:text-[13.5px] font-medium transition-colors ${
                    active
                      ? "text-royal-600 bg-ice-50"
                      : "text-charcoal-900 hover:text-royal-600 hover:bg-ice-50/70"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute inset-x-2.5 2xl:inset-x-3 bottom-1 h-[2px] rounded-full bg-gold-500"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Tablet Condensed Nav (1024px–1279px) */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex xl:hidden items-center gap-0.5"
          >
            {siteConfig.mainNav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-md px-1.5 py-1.5 font-[family-name:var(--font-inter)] text-[11.5px] font-medium transition-colors ${
                    active
                      ? "text-royal-600 bg-ice-50"
                      : "text-charcoal-900 hover:text-royal-600 hover:bg-ice-50/70"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/admissions"
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-gold-500 px-3.5 py-2 text-xs font-semibold text-navy-950 shadow-sm transition-all hover:bg-gold-400 xl:px-5 xl:py-2.5 xl:text-sm"
            >
              <span>Admission Enquiry</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-lg border border-slate-200 text-navy-900 transition-colors hover:bg-ice-50 lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-navy-950/65 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={prefersReducedMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 bg-navy-900 px-5 py-4 text-white">
                <div className="flex items-center gap-2.5">
                  <SchoolCrest size={34} variant="dark" />
                  <div>
                    <p className="font-serif text-base font-bold leading-tight">
                      {siteConfig.schoolName}
                    </p>
                    <p className="text-[11px] text-gold-400">
                      Est. {siteConfig.established}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile navigation links"
                className="flex-1 overflow-y-auto px-4 py-5"
              >
                <ul className="space-y-1.5">
                  {siteConfig.mainNav.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`flex min-h-[44px] items-center justify-between rounded-lg px-4 py-2.5 font-[family-name:var(--font-inter)] text-sm font-medium transition-colors ${
                            active
                              ? "bg-navy-900 text-white"
                              : "text-charcoal-900 hover:bg-ice-50 hover:text-royal-600"
                          }`}
                          aria-current={active ? "page" : undefined}
                        >
                          <span>{item.label}</span>
                          {active && (
                            <span
                              className="h-2 w-2 rounded-full bg-gold-500"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6 border-t border-slate-200 pt-5">
                  <Link
                    href="/admissions"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950 shadow-sm transition-colors hover:bg-gold-400"
                  >
                    <span>Admission Enquiry</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-6 rounded-xl bg-ice-50 p-4 text-xs text-slate-600">
                  <p className="font-semibold text-navy-900">
                    {siteConfig.institutionName}
                  </p>
                  <p className="mt-1 leading-relaxed">
                    {siteConfig.address.street}, {siteConfig.address.town},{" "}
                    {siteConfig.address.district}, {siteConfig.address.state} –{" "}
                    {siteConfig.address.postalCode}
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {siteConfig.contact.phoneDisplay &&
                      siteConfig.contact.phoneHref && (
                        <a
                          href={siteConfig.contact.phoneHref}
                          className="inline-flex items-center gap-1.5 font-medium text-royal-600"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{siteConfig.contact.phoneDisplay}</span>
                        </a>
                      )}
                    {siteConfig.contact.secondaryPhoneDisplay &&
                      siteConfig.contact.secondaryPhoneHref && (
                        <a
                          href={siteConfig.contact.secondaryPhoneHref}
                          className="inline-flex items-center gap-1.5 font-medium text-royal-600"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{siteConfig.contact.secondaryPhoneDisplay}</span>
                        </a>
                      )}
                  </div>
                </div>
              </nav>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
