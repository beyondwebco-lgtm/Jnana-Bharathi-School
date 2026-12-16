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
      "Main academic building and campus courtyard at Jnana Bharathi Institutions, Dodagatta Road, Kalyandurg.",
    image: "/images/gallery/campus-courtyard.webp",
    imageAlt:
      "Main academic building and courtyard at Jnana Bharathi Institutions, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-campus-front",
    title: "School Campus Building & Flag Mast",
    category: "School Campus",
    caption:
      "Front elevation of the school building, flag mast and tree-lined campus grounds at Jnana Bharathi School, Kalyandurg.",
    image: "/images/gallery/campus-building-front.webp",
    imageAlt:
      "Front elevation and flag mast at Jnana Bharathi School campus, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-classrooms",
    title: "Classroom Learning & Study Session",
    category: "Classrooms",
    caption:
      "Students engaged in focused classroom writing and study at Jnana Bharathi Institutions, Kalyandurg.",
    image: "/images/gallery/classroom-1.webp",
    imageAlt:
      "Students writing and studying in a classroom at Jnana Bharathi Institutions, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-classrooms-2",
    title: "Interactive Teacher-Led Instruction",
    category: "Classrooms",
    caption:
      "Teacher instructing students in a secondary classroom at Jnana Bharathi School, Kalyandurg.",
    image: "/images/gallery/classroom-2.webp",
    imageAlt:
      "Teacher instructing attentive students in a classroom at Jnana Bharathi School, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-classrooms-3",
    title: "Guided Classroom Practice",
    category: "Classrooms",
    caption:
      "Faculty guiding students individually during classroom assignments and exercises.",
    image: "/images/gallery/classroom-3.webp",
    imageAlt:
      "Teacher guiding students at desks during a classroom session at Jnana Bharathi School",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-classrooms-4",
    title: "Board & Digital Classroom Teaching",
    category: "Classrooms",
    caption:
      "Subject instruction combining traditional board teaching and classroom displays at Jnana Bharathi School.",
    image: "/images/gallery/classroom-4.webp",
    imageAlt:
      "Teacher explaining a lesson at the classroom board to students at Jnana Bharathi School",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-computer",
    title: "Computer Education Laboratory",
    category: "Computer Education",
    caption:
      "Students practicing hands-on computer education in the school computer laboratory at Jnana Bharathi Institutions.",
    image: "/images/gallery/computer-lab-1.webp",
    imageAlt:
      "Students learning at desktop computers in the Computer Education lab at Jnana Bharathi School",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-computer-2",
    title: "Practical Computer Lab Session",
    category: "Computer Education",
    caption:
      "Girls practicing computer skills during a supervised computer education session.",
    image: "/images/gallery/computer-lab-2.webp",
    imageAlt:
      "Girls practicing on desktop systems in the Jnana Bharathi School computer lab",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-computer-3",
    title: "Full Computer Lab View",
    category: "Computer Education",
    caption:
      "Students working across multiple desktop workstations during a computer lab period.",
    image: "/images/gallery/computer-lab-3.webp",
    imageAlt:
      "Overview of students working at computer stations in the Jnana Bharathi School computer lab",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-computer-4",
    title: "Desktop Computer Workstations",
    category: "Computer Education",
    caption:
      "Dedicated desktop computer workstations arranged for practical student training.",
    image: "/images/gallery/computer-lab-4.webp",
    imageAlt:
      "Row of desktop computers in the Jnana Bharathi School computer laboratory",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-computer-5",
    title: "Spacious Computer Education Hall",
    category: "Computer Education",
    caption:
      "Interior view of the computer education hall equipped with desktop workstations.",
    image: "/images/gallery/computer-lab-5.webp",
    imageAlt:
      "Interior view of the computer laboratory hall at Jnana Bharathi Institutions",
    aspect: "wide",
    isRepresentativePlaceholder: false,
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
    title: "NCC Ceremonial Guard & Campus Parade",
    category: "NCC Activities",
    caption:
      "NCC cadets standing guard alongside school leadership and students during a campus ceremonial gathering.",
    image: "/images/gallery/ncc-1.webp",
    imageAlt:
      "NCC cadets in ceremonial uniform with faculty and students on the Jnana Bharathi School ground",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-ncc-2",
    title: "NCC Cadets Awareness Campaign",
    category: "NCC Activities",
    caption:
      "Boys and girls NCC cadets presenting student awareness posters in front of the school campus.",
    image: "/images/gallery/ncc-2.webp",
    imageAlt:
      "NCC cadets holding awareness posters at Jnana Bharathi School campus, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-ncc-3",
    title: "NCC Girls & Boys Cadet Contingent",
    category: "NCC Activities",
    caption:
      "Jnana Bharathi School NCC cadet contingent showcasing teamwork and discipline.",
    image: "/images/gallery/ncc-3.webp",
    imageAlt:
      "Jnana Bharathi School NCC cadet contingent posing with posters on campus",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-ncc-4",
    title: "NCC Cadets & Faculty Mentorship",
    category: "NCC Activities",
    caption:
      "Girl NCC cadets with faculty mentor inside a classroom at Jnana Bharathi School.",
    image: "/images/gallery/ncc-4.webp",
    imageAlt:
      "Girl NCC cadets standing with a faculty member in a classroom at Jnana Bharathi School",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-ncc-5",
    title: "NCC Cadets in Academic Competitions",
    category: "NCC Activities",
    caption:
      "NCC cadet representing CV Raman House during the Class 9 Spell Bee Competition.",
    image: "/images/gallery/ncc-5.webp",
    imageAlt:
      "NCC cadet and student beside the interactive panel during a school competition",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-ncc-6",
    title: "NCC Leadership & School Assembly",
    category: "NCC Activities",
    caption:
      "NCC cadet assisting on stage during an outdoor school assembly at Jnana Bharathi Institutions.",
    image: "/images/gallery/ncc-6.webp",
    imageAlt:
      "Outdoor school assembly with NCC cadet and faculty addressing students at Jnana Bharathi School",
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
      "Students reading newspapers and books in the school library reading room at Jnana Bharathi Institutions, Kalyandurg.",
    image: "/images/gallery/library-reading.webp",
    imageAlt:
      "Students reading in the school library at Jnana Bharathi Institutions, Kalyandurg",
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
