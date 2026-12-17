export interface NavItem {
  label: string;
  href: string;
}

export interface SocialChannel {
  name: "Facebook" | "Instagram" | "YouTube";
  url: string | null;
}

export const siteConfig = {
  schoolName: "Jnana Bharathi School",
  institutionName: "Jnana Bharathi Institutions",
  logoPath: "/images/brand/school-logo.webp",
  tagline: "Inspiring Young Minds. Building Brighter Futures.",
  established: "June 1990",
  establishedYear: 1990,
  experienceYears: "36+",
  experienceRange: "1990–2026",
  industry: "Education",
  admissionsYearConfirmed: false,
  address: {
    title: "Jnana Bharathi Institutions",
    street: "Dodagatta Road",
    town: "Kalyandurg",
    district: "Anantapur District",
    state: "Andhra Pradesh",
    postalCode: "515761",
    country: "India",
    full: "Jnana Bharathi Institutions, Dodagatta Road, Kalyandurg, Anantapur District, Andhra Pradesh – 515761, India.",
    mapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Jnana+Bharathi+Institutions+Dodagatta+Road+Kalyandurg+Andhra+Pradesh+515761",
    /**
     * Set to true and provide verified embedUrl / coordinates once the exact
     * campus marker is confirmed by school administration.
     */
    mapsMarkerVerified: false,
    mapsEmbedUrl: null as string | null,
  },
  contact: {
    /**
     * Populate official details before production launch.
     * Phone, WhatsApp, and email actions activate automatically when set.
     */
    phoneDisplay: "+91 94402 15655" as string | null,
    phoneHref: "tel:+919440215655" as string | null,
    whatsappNumber: "919440215655" as string | null,
    secondaryPhoneDisplay: "+91 98669 24537" as string | null,
    secondaryPhoneHref: "tel:+919866924537" as string | null,
    secondaryWhatsappNumber: "919866924537" as string | null,
    email: "jnanabharathi977@gmail.com" as string | null,
    officeHours: "Monday – Saturday (Working Days)",
  },
  domain: {
    /**
     * Set confirmed canonical domain (e.g. "https://jnanabharathischool.in")
     * before final production deployment to emit canonical URLs & sitemap entries.
     */
    confirmedOrigin: null as string | null,
  },
  socialChannels: [
    { name: "Facebook", url: null },
    { name: "Instagram", url: null },
    { name: "YouTube", url: null },
  ] as SocialChannel[],
  aboutSummary:
    "Jnana Bharathi Institutions is an educational institution committed to providing quality education, academic excellence, discipline and all-round development.",
  aboutParagraphs: [
    "Jnana Bharathi Institutions is an educational institution committed to providing quality education, academic excellence, discipline and all-round development.",
    "The institution focuses on building students' knowledge, confidence, communication skills, creativity and practical learning abilities.",
    "Established in June 1990, Jnana Bharathi Institutions began its educational journey in Kalyandurg, Andhra Pradesh, with a vision of providing quality education, promoting academic excellence and nurturing the overall development of students.",
    "With more than three decades of commitment to education, the institution combines strong academic foundations with modern teaching methods, practical learning, technology and extracurricular activities.",
  ],
  vision: {
    statement:
      "To nurture knowledgeable, confident, disciplined and responsible individuals who are prepared to achieve academic success and contribute positively to society.",
    approvalNote:
      "Proposed institutional statement — subject to formal approval by school management prior to final publication.",
  },
  mission: {
    statement:
      "To provide quality education through academic excellence, modern teaching methods, practical learning, creativity, communication skills and holistic student development.",
    approvalNote:
      "Proposed institutional statement — subject to formal approval by school management prior to final publication.",
  },
  mainNav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Academics", href: "/academics" },
    { label: "Facilities", href: "/facilities" },
    { label: "Student Life", href: "/student-life" },
    { label: "Management", href: "/management" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ] as NavItem[],
  credits: {
    copyright: "© 2026 Jnana Bharathi Institutions. All Rights Reserved.",
    developer: "Website Designed & Developed by Beyond Webco.",
  },
} as const;
