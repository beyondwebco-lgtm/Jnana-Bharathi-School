export interface FacilityItem {
  id: string;
  title: string;
  category: "Academic & Tech" | "Student Support" | "Co-Curricular";
  description: string;
  details: string;
  image: string;
  imageAlt: string;
  gridSpan?: "featured" | "wide" | "standard";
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
      "Representative visual of Digital Classrooms with interactive panels — official school photograph pending",
    gridSpan: "featured",
  },
  {
    id: "computer-education",
    title: "Computer Education",
    category: "Academic & Tech",
    description: "Computer education and practical technology training.",
    details:
      "Dedicated computer education sessions help students build practical computing proficiency and confidence with essential software and digital skills.",
    image: "/images/facilities/computer-education.webp",
    imageAlt:
      "Representative visual of Computer Education lab — official school photograph pending",
    gridSpan: "standard",
  },
  {
    id: "robotics-ai-coding",
    title: "Robotics, AI and Coding",
    category: "Academic & Tech",
    description:
      "Opportunities to explore innovation and emerging technologies.",
    details:
      "Dedicated exposure to robotics, artificial intelligence and coding fosters logical thinking, curiosity and future-ready problem-solving skills.",
    image: "/images/facilities/robotics-ai-coding.webp",
    imageAlt:
      "Representative visual of Robotics, AI and Coding learning — official school photograph pending",
    gridSpan: "standard",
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
      "Representative visual of School Library facilities — official school photograph pending",
    gridSpan: "standard",
  },
  {
    id: "hostel-facilities",
    title: "Hostel Facilities",
    category: "Student Support",
    description:
      "Residential facilities supporting students' educational journey.",
    details:
      "Residential hostel support is available for students seeking a structured, disciplined study environment alongside their schooling at Jnana Bharathi Institutions.",
    image: "/images/facilities/hostel.webp",
    imageAlt:
      "Representative visual of Hostel Facilities — official school photograph pending",
    gridSpan: "standard",
  },
  {
    id: "transportation-facilities",
    title: "Transportation Facilities",
    category: "Student Support",
    description: "School transportation facilities for students.",
    details:
      "School transportation services support safe and convenient daily commuting for students travelling to and from campus.",
    image: "/images/facilities/transportation.webp",
    imageAlt:
      "Representative visual of School Transportation facilities — official school photograph pending",
    gridSpan: "wide",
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
      "Representative visual of Sports and Physical Education — official school photograph pending",
    gridSpan: "standard",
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
      "Representative visual of NCC Training for boys and girls — official school photograph pending",
    gridSpan: "standard",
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
      "Representative visual of Drawing and Creative Arts — official school photograph pending",
    gridSpan: "standard",
  },
  {
    id: "educational-tours",
    title: "Educational Tours",
    category: "Co-Curricular",
    description: "Providing learning experiences beyond the classroom.",
    details:
      "Organized educational tours broaden students' perspectives through real-world observation, shared discovery and experiential learning.",
    image: "/images/facilities/educational-tours.webp",
    imageAlt:
      "Representative visual of Educational Tours — official school photograph pending",
    gridSpan: "standard",
  },
];
