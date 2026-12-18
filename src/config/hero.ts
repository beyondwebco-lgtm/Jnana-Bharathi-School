export interface HeroImageSlide {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  fit: "contain" | "cover";
  objectPosition: string;
}

/**
 * Centralized Hero Carousel Configuration.
 * Add, remove, or reorder entries here; place optimized WebP files in /public/images/hero/.
 */
export const heroImages: HeroImageSlide[] = [
  {
    id: "hero-school-crest",
    src: "/images/hero/hero-1.webp",
    alt: "Jnana Bharathi School, Kalyandurg official emblem",
    width: 1024,
    height: 1024,
    fit: "contain",
    objectPosition: "object-center",
  },
  {
    id: "hero-correspondent",
    src: "/images/hero/hero-2.webp",
    alt: "M. Ramesh Babu, Correspondent at Jnana Bharathi Institutions, Kalyandurg",
    width: 854,
    height: 1024,
    fit: "contain",
    objectPosition: "object-center",
  },
  {
    id: "hero-campus-building",
    src: "/images/hero/hero-3.webp",
    alt: "Jnana Bharathi Institutions school campus building and courtyard, Kalyandurg",
    width: 1024,
    height: 430,
    fit: "cover",
    objectPosition: "object-[72%_center]",
  },
  {
    id: "hero-ncc-parade",
    src: "/images/hero/hero-4.webp",
    alt: "Jnana Bharathi School girls NCC cadet contingent with Correspondent M. Ramesh Babu and faculty on campus",
    width: 1600,
    height: 720,
    fit: "cover",
    objectPosition: "object-[center_65%]",
  },
  {
    id: "hero-main-entrance",
    src: "/images/hero/hero-5.webp",
    alt: "Jnana Bharathi Educational Institutions front entrance gate and campus building, Dodagatta Road, Kalyandurg",
    width: 1600,
    height: 719,
    fit: "cover",
    objectPosition: "object-[center_60%]",
  },
];
