export interface FacilityItem {
  id: string;
  title: string;
  category: "Academic & Tech" | "Co-Curricular" | "Campus Support";
  description: string;
  details: string;
  image: string;
  imageAlt: string;
  gridSpan?: "featured" | "wide" | "standard";
  isRepresentativePlaceholder?: boolean;
}

export const facilitiesList: FacilityItem[] = [
  {
    id: "digital-classrooms",
    title: "Digital Classrooms",
    category: "Academic & Tech",
    description:
      "Modern learning environments supported by interactive digital panels.",
    details:
      "Digital classrooms combine traditional teacher-led instruction with interactive visual panels to make complex academic topics clearer and more engaging.",
    image: "/images/facilities/digital-classrooms.webp",
    imageAlt:
      "Digital Classroom with interactive learning panel at Jnana Bharathi School, Kalyandurg",
    gridSpan: "featured",
    isRepresentativePlaceholder: false,
  },
  {
    id: "library-facilities",
    title: "Library Facilities",
    category: "Academic & Tech",
    description:
      "Encouraging reading habits, independent learning and knowledge development.",
    details:
      "A calm reading environment designed to nurture curiosity, independent study habits and broader knowledge beyond textbooks.",
    image: "/images/facilities/library.webp",
    imageAlt:
      "School Library and reading room at Jnana Bharathi School, Kalyandurg",
    gridSpan: "standard",
    isRepresentativePlaceholder: false,
  },
  {
    id: "sports-physical-education",
    title: "Sports and Physical Education",
    category: "Co-Curricular",
    description:
      "Encouraging physical fitness, teamwork and discipline.",
    details:
      "Regular sports and physical education activities promote active health, sportsmanship, teamwork and resilience alongside academic study.",
    image: "/images/facilities/sports.webp",
    imageAlt:
      "Students playing sports and athletics on the playground at Jnana Bharathi School, Kalyandurg",
    gridSpan: "standard",
    isRepresentativePlaceholder: false,
  },
  {
    id: "ncc-training",
    title: "NCC Training",
    category: "Co-Curricular",
    description: "NCC training opportunities for both boys and girls.",
    details:
      "National Cadet Corps (NCC) participation instills discipline, leadership, civic responsibility and confidence among both boys and girls.",
    image: "/images/facilities/ncc.webp",
    imageAlt:
      "NCC cadets marching during NCC training at Jnana Bharathi School, Kalyandurg",
    gridSpan: "standard",
    isRepresentativePlaceholder: false,
  },
  {
    id: "drawing-creative-arts",
    title: "Drawing and Creative Arts",
    category: "Co-Curricular",
    description:
      "Encouraging artistic expression, imagination and creativity.",
    details:
      "Dedicated encouragement for drawing and creative arts helps students express ideas visually and balance analytical study with creativity.",
    image: "/images/facilities/creative-arts.webp",
    imageAlt:
      "Students painting and sketching in the Drawing and Creative Arts session at Jnana Bharathi School, Kalyandurg",
    gridSpan: "standard",
    isRepresentativePlaceholder: false,
  },
  {
    id: "iit-foundation",
    title: "IIT Foundation",
    category: "Academic & Tech",
    description:
      "IIT-based online exams, conceptual training and computer-based assessment readiness.",
    details:
      "Students gain structured exposure to IIT Foundation concepts alongside computer-based online exams to build analytical speed, accuracy and competitive confidence.",
    image: "/images/facilities/iit-foundation.webp",
    imageAlt:
      "Students taking IIT-based online exam in the computer lab at Jnana Bharathi High School, Kalyandurg",
    gridSpan: "standard",
    isRepresentativePlaceholder: false,
  },
  {
    id: "assembly",
    title: "Assembly",
    category: "Co-Curricular",
    description:
      "Daily open-air campus morning assembly nurturing unity, values and student discipline.",
    details:
      "Students gather across the open campus courtyard each morning for prayer, thought for the day, announcements and disciplined collective conduct.",
    image: "/images/facilities/assembly.webp",
    imageAlt:
      "Students gathered in disciplined rows during morning Assembly in the Jnana Bharathi School campus courtyard, Kalyandurg",
    gridSpan: "featured",
    isRepresentativePlaceholder: false,
  },
  {
    id: "transportation-facility",
    title: "Transportation Facility",
    category: "Campus Support",
    description:
      "School transportation facilities supporting safe daily student commutes.",
    details:
      "School buses help students commute conveniently between their homes and campus with supervised, dependable daily transport support.",
    image: "/images/facilities/transportation.webp",
    imageAlt:
      "Fleet of Jnana Bharathi school buses parked on campus in front of the school building, Kalyandurg",
    gridSpan: "featured",
    isRepresentativePlaceholder: false,
  },
  {
    id: "cultural-events",
    title: "Cultural Events",
    category: "Co-Curricular",
    description:
      "Vibrant stage programmes, national celebrations and student cultural performances.",
    details:
      "Annual celebrations, Independence Day cultural formations and themed stage events encourage teamwork, expression, confidence and shared school pride.",
    image: "/images/facilities/cultural-events.webp",
    imageAlt:
      "Students performing a patriotic cultural formation with the national flag on the Jnana Bharathi School campus stage, Kalyandurg",
    gridSpan: "standard",
    isRepresentativePlaceholder: false,
  },
];
