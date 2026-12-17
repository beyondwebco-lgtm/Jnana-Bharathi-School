import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

const baseKeywords = [
  "Jnana Bharathi School Kalyandurg",
  "Jnana Bharathi Institutions",
  "Schools in Kalyandurg",
  "Schools in Anantapur District",
  "IIT-JEE Foundation School in Kalyandurg",
  "Digital Classroom Schools in Kalyandurg",
  "Robotics and AI Education in Kalyandurg",
  "NCC School in Kalyandurg",
  "Schools with Hostel Facilities in Kalyandurg",
  "Primary and Secondary Education in Kalyandurg",
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageSeoOptions): Metadata {
  const origin = siteConfig.domain.confirmedOrigin;
  const canonicalUrl = origin ? `${origin}${path === "/" ? "" : path}` : undefined;

  return {
    title,
    description,
    keywords: [...baseKeywords, ...keywords],
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.institutionName,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      images: [
        {
          url: "/images/campus/hero-campus.webp",
          width: 1600,
          height: 900,
          alt: `${siteConfig.institutionName} — Kalyandurg, Andhra Pradesh`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/campus/hero-campus.webp"],
    },
  };
}

export function getSchoolStructuredData() {
  const origin = siteConfig.domain.confirmedOrigin;

  return {
    "@context": "https://schema.org",
    "@type": ["School", "EducationalOrganization"],
    name: siteConfig.institutionName,
    alternateName: siteConfig.schoolName,
    foundingDate: "1990-06",
    description:
      "Jnana Bharathi Institutions, Kalyandurg, provides quality primary and secondary education since June 1990, along with IIT-JEE Foundation coaching, digital classrooms, robotics, AI, coding, NCC, hostel and transportation facilities.",
    ...(origin ? { url: origin } : {}),
    ...(siteConfig.contact.phoneDisplay
      ? {
          telephone: siteConfig.contact.secondaryPhoneDisplay
            ? [
                siteConfig.contact.phoneDisplay,
                siteConfig.contact.secondaryPhoneDisplay,
              ]
            : siteConfig.contact.phoneDisplay,
        }
      : {}),
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.town,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Kalyandurg, Anantapur District, Andhra Pradesh",
    },
  };
}

export interface BreadcrumbNode {
  name: string;
  href: string;
}

export function getBreadcrumbStructuredData(items: BreadcrumbNode[]) {
  const origin = siteConfig.domain.confirmedOrigin;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(origin
        ? { item: `${origin}${item.href === "/" ? "" : item.href}` }
        : {}),
    })),
  };
}
