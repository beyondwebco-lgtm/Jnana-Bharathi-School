export const galleryCategories = [
  "All",
  "School Campus",
  "Classrooms",
  "Computer Education",
  "Robotics and AI",
  "NCC Activities",
  "Sports",
  "Creative Arts",
  "Library",
  "Educational Tours",
  "School Events",
  "Hostel",
  "Transportation",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  image: string;
  imageAlt: string;
  aspect: "tall" | "wide" | "square";
  isRepresentativePlaceholder: boolean;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-campus",
    title: "Jnana Bharathi Campus Overview",
    category: "School Campus",
    caption:
      "Representative architectural illustration for Jnana Bharathi Institutions campus (official photograph pending).",
    image: "/images/campus/hero-campus.webp",
    imageAlt:
      "Representative illustration of School Campus — official photograph pending",
    aspect: "wide",
    isRepresentativePlaceholder: true,
  },
  {
    id: "gal-classrooms",
    title: "Digital Classrooms & Interactive Panels",
    category: "Classrooms",
    caption:
      "Digital classroom environment with interactive learning panel at Jnana Bharathi School, Kalyandurg.",
    image: "/images/facilities/digital-classrooms.webp",
    imageAlt:
      "Digital Classroom with interactive learning panel at Jnana Bharathi School, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-computer",
    title: "Computer Education Laboratory",
    category: "Computer Education",
    caption:
      "Representative visual for practical computer education sessions (official photograph pending).",
    image: "/images/facilities/computer-education.webp",
    imageAlt:
      "Representative illustration of Computer Education lab — official photograph pending",
    aspect: "square",
    isRepresentativePlaceholder: true,
  },
  {
    id: "gal-robotics",
    title: "Robotics, AI and Coding Workshop",
    category: "Robotics and AI",
    caption:
      "Representative visual for robotics, artificial intelligence and coding activities (official photograph pending).",
    image: "/images/facilities/robotics-ai-coding.webp",
    imageAlt:
      "Representative illustration of Robotics and AI activities — official photograph pending",
    aspect: "wide",
    isRepresentativePlaceholder: true,
  },
  {
    id: "gal-ncc",
    title: "NCC Training for Boys and Girls",
    category: "NCC Activities",
    caption:
      "NCC cadets participating in parade and discipline training at Jnana Bharathi School, Kalyandurg.",
    image: "/images/facilities/ncc.webp",
    imageAlt:
      "NCC cadets marching during NCC training at Jnana Bharathi School, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-sports",
    title: "Sports and Physical Education",
    category: "Sports",
    caption:
      "Students participating in cricket, volleyball and sports at Jnana Bharathi School, Kalyandurg.",
    image: "/images/facilities/sports.webp",
    imageAlt:
      "Students playing cricket and volleyball on the school playground at Jnana Bharathi School, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-arts",
    title: "Drawing and Creative Arts",
    category: "Creative Arts",
    caption:
      "Students practicing drawing, painting and creative art expression at Jnana Bharathi School, Kalyandurg.",
    image: "/images/facilities/creative-arts.webp",
    imageAlt:
      "Students painting and sketching in the Drawing and Creative Arts session at Jnana Bharathi School, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-library",
    title: "School Library & Reading Space",
    category: "Library",
    caption:
      "Students reading and studying in the school library at Jnana Bharathi School, Kalyandurg.",
    image: "/images/facilities/library.webp",
    imageAlt:
      "School Library and reading room at Jnana Bharathi School, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-tours",
    title: "Educational Tours & Field Learning",
    category: "Educational Tours",
    caption:
      "Students and faculty exploring heritage sites during guided educational tours at Jnana Bharathi School.",
    image: "/images/facilities/educational-tours.webp",
    imageAlt:
      "Students and teacher on an educational heritage tour at Jnana Bharathi School",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-events",
    title: "School Assemblies & Academic Celebrations",
    category: "School Events",
    caption:
      "Representative visual for institutional gatherings and student events (official photograph pending).",
    image: "/images/gallery/school-events.webp",
    imageAlt:
      "Representative illustration of School Events — official photograph pending",
    aspect: "square",
    isRepresentativePlaceholder: true,
  },
  {
    id: "gal-hostel",
    title: "Residential Hostel Support",
    category: "Hostel",
    caption:
      "Representative visual for student residential hostel facilities (official photograph pending).",
    image: "/images/facilities/hostel.webp",
    imageAlt:
      "Representative illustration of Hostel facilities — official photograph pending",
    aspect: "square",
    isRepresentativePlaceholder: true,
  },
  {
    id: "gal-transport",
    title: "School Transportation Network",
    category: "Transportation",
    caption:
      "Representative visual for student school transportation facilities (official photograph pending).",
    image: "/images/facilities/transportation.webp",
    imageAlt:
      "Representative illustration of School Transportation — official photograph pending",
    aspect: "wide",
    isRepresentativePlaceholder: true,
  },
];
