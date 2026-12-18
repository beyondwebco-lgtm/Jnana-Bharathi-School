import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SchoolCrest } from "@/components/ui/SchoolCrest";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Student Life", href: "/student-life" },
  { label: "Management", href: "/management" },
  { label: "Gallery", href: "/gallery" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact Us", href: "/contact" },
];

const academicLinks = [
  { label: "Academics Overview", href: "/academics" },
  { label: "Primary Education", href: "/academics#primary-education" },
  { label: "Secondary Education", href: "/academics#secondary-education" },
  {
    label: "IIT-JEE Foundation Coaching",
    href: "/academics/iit-jee-foundation",
  },
  { label: "Jnana Bharathi Junior College", href: "/academics#junior-college" },
  { label: "Robotics, AI and Coding", href: "/academics/technology" },
];

const facilityLinks = [
  { label: "Digital Classrooms", href: "/facilities#digital-classrooms" },
  { label: "Library Facilities", href: "/facilities#library-facilities" },
  {
    label: "Sports & Physical Education",
    href: "/facilities#sports-physical-education",
  },
  { label: "NCC Training", href: "/facilities#ncc-training" },
  {
    label: "Drawing & Creative Arts",
    href: "/facilities#drawing-creative-arts",
  },
  { label: "IIT Foundation", href: "/facilities#iit-foundation" },
  { label: "Assembly", href: "/facilities#assembly" },
  {
    label: "Transportation Facility",
    href: "/facilities#transportation-facility",
  },
  { label: "Cultural Events", href: "/facilities#cultural-events" },
];

export function SiteFooter() {
  const configuredSocials = siteConfig.socialChannels.filter(
    (s) => s.url !== null
  );

  return (
    <footer className="bg-navy-950 text-slate-300 border-t-2 border-gold-500/70">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <SchoolCrest size={48} variant="dark" />
              <div>
                <p className="font-serif text-xl font-bold text-white">
                  {siteConfig.schoolName}
                </p>
                <p className="text-xs font-medium tracking-wider text-gold-400 uppercase">
                  {siteConfig.institutionName}
                </p>
              </div>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {siteConfig.aboutSummary}
            </p>

            <div className="mt-5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl sm:rounded-full border border-gold-500/35 bg-navy-900 px-3.5 py-1.5 text-xs font-medium text-gold-400">
              <span>Established in 1990</span>
              <span aria-hidden="true">•</span>
              <span>36+ Years of Educational Legacy</span>
            </div>

            {/* Social Media Links */}
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Official Channels
              </p>
              {configuredSocials.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {configuredSocials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-navy-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-gold-400 hover:text-gold-400"
                    >
                      <span>{social.name}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-xs text-slate-400">
                  Official social media links will be activated upon
                  verification by school administration.
                </p>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Programmes */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white">
              Academic Programmes
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {academicLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-7 font-serif text-base font-semibold text-white">
              School Facilities
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {facilityLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details & Address */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white">
              Campus Address & Contact
            </h3>
            <div className="mt-4 space-y-3.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed text-slate-300">
                  <strong className="font-medium text-white">
                    {siteConfig.address.title}
                  </strong>
                  <br />
                  {siteConfig.address.street}, {siteConfig.address.town},
                  <br />
                  {siteConfig.address.district}, {siteConfig.address.state} –{" "}
                  {siteConfig.address.postalCode}, {siteConfig.address.country}.
                </address>
              </div>

              {siteConfig.contact.phoneDisplay && siteConfig.contact.phoneHref ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <Phone
                      className="h-4 w-4 shrink-0 text-gold-400"
                      aria-hidden="true"
                    />
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="transition-colors hover:text-gold-400"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                  {siteConfig.contact.secondaryPhoneDisplay &&
                    siteConfig.contact.secondaryPhoneHref && (
                      <div className="flex items-center gap-2.5">
                        <Phone
                          className="h-4 w-4 shrink-0 text-gold-400"
                          aria-hidden="true"
                        />
                        <a
                          href={siteConfig.contact.secondaryPhoneHref}
                          className="transition-colors hover:text-gold-400"
                        >
                          {siteConfig.contact.secondaryPhoneDisplay}
                        </a>
                      </div>
                    )}
                </div>
              ) : (
                <div className="flex items-start gap-2.5 text-xs text-slate-400">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-400/70"
                    aria-hidden="true"
                  />
                  <span>
                    Official telephone number pending configuration by school
                    office.
                  </span>
                </div>
              )}

              {siteConfig.contact.email ? (
                <div className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-gold-400"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="break-all transition-colors hover:text-gold-400"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              ) : (
                <div className="flex items-start gap-2.5 text-xs text-slate-400">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-400/70"
                    aria-hidden="true"
                  />
                  <span>
                    Official institutional email address pending confirmation.
                  </span>
                </div>
              )}

              <div className="pt-2">
                <Link
                  href="/admissions"
                  className="inline-flex items-center justify-center rounded-lg bg-gold-500 px-4 py-2.5 text-xs font-semibold text-navy-950 transition-colors hover:bg-gold-400"
                >
                  Admission Enquiry
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>{siteConfig.credits.copyright}</p>
            <p className="text-slate-400">{siteConfig.credits.developer}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-gold-400"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-gold-400"
            >
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
