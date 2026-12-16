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
      "Students in the digital and computer-equipped classroom at Jnana Bharathi Institutions, Kalyandurg.",
    image: "/images/facilities/digital-classrooms.webp",
    imageAlt:
      "Students learning in the digital classroom at Jnana Bharathi Institutions, Kalyandurg",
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
      "Representative visual for NCC cadet training and leadership (official photograph pending).",
    image: "/images/facilities/ncc.webp",
    imageAlt:
      "Representative illustration of NCC Activities — official photograph pending",
    aspect: "tall",
    isRepresentativePlaceholder: true,
  },
  {
    id: "gal-sports",
    title: "Sports and Physical Education",
    category: "Sports",
    caption:
      "Representative visual for athletics, teamwork and physical education (official photograph pending).",
    image: "/images/facilities/sports.webp",
    imageAlt:
      "Representative illustration of Sports activities — official photograph pending",
    aspect: "square",
    isRepresentativePlaceholder: true,
  },
  {
    id: "gal-arts",
    title: "Drawing and Creative Arts",
    category: "Creative Arts",
    caption:
      "Representative visual for student drawing and creative art expression (official photograph pending).",
    image: "/images/facilities/creative-arts.webp",
    imageAlt:
      "Representative illustration of Creative Arts — official photograph pending",
    aspect: "square",
    isRepresentativePlaceholder: true,
  },
  {
    id: "gal-library",
    title: "School Library & Reading Space",
    category: "Library",
    caption:
      "Representative visual for reading habits and independent study (official photograph pending).",
    image: "/images/facilities/library.webp",
    imageAlt:
      "Representative illustration of School Library — official photograph pending",
    aspect: "tall",
    isRepresentativePlaceholder: true,
  },
  {
    id: "gal-tours",
    title: "Educational Tours & Field Learning",
    category: "Educational Tours",
    caption:
      "Representative visual for guided educational tours beyond the classroom (official photograph pending).",
    image: "/images/facilities/educational-tours.webp",
    imageAlt:
      "Representative illustration of Educational Tours — official photograph pending",
    aspect: "wide",
    isRepresentativePlaceholder: true,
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
