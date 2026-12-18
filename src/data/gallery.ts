export const galleryCategories = [
  "All",
  "School Campus",
  "IIT Foundation",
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
  fit?: "cover" | "contain";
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
    id: "gal-assembly",
    title: "Assembly",
    category: "School Events",
    caption: "Assembly",
    image: "/images/gallery/assembly.webp",
    imageAlt:
      "Students gathered in disciplined rows for morning Assembly at Jnana Bharathi School, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-ncc-7",
    title: "NCC",
    category: "NCC Activities",
    caption: "NCC",
    image: "/images/gallery/ncc-7.webp",
    imageAlt:
      "Boys NCC cadets marching during parade drill at Jnana Bharathi School, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-ncc-8",
    title: "NCC",
    category: "NCC Activities",
    caption: "NCC",
    image: "/images/gallery/ncc-8.webp",
    imageAlt:
      "Girls NCC cadets in formation during NCC training on campus at Jnana Bharathi School, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-ncc-9",
    title: "NCC",
    category: "NCC Activities",
    caption: "NCC",
    image: "/images/gallery/ncc-9.webp",
    imageAlt:
      "Jnana Bharathi School girls NCC cadet contingent with Correspondent M. Ramesh Babu and faculty on campus",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-drawing-classes-poster",
    title: "Drawing classes",
    category: "Creative Arts",
    caption: "Drawing classes",
    image: "/images/gallery/drawing-class-poster.webp",
    imageAlt:
      "Jnana Bharathi High School Drawing Class poster showcasing student sketching and creative art activities",
    aspect: "tall",
    fit: "contain",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-drawing-classes-session",
    title: "Drawing classes",
    category: "Creative Arts",
    caption: "Drawing classes",
    image: "/images/gallery/drawing-class-session.webp",
    imageAlt:
      "Students practicing drawing and sketching inside a hall during drawing classes at Jnana Bharathi School, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-physical-education-1",
    title: "PHYSICAL EDUCATION",
    category: "Sports",
    caption: "PHYSICAL EDUCATION",
    image: "/images/gallery/physical-education-1.webp",
    imageAlt:
      "Jnana Bharathi High School Saturday Master Drill physical education poster",
    aspect: "tall",
    fit: "contain",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-physical-education-2",
    title: "PHYSICAL EDUCATION",
    category: "Sports",
    caption: "PHYSICAL EDUCATION",
    image: "/images/gallery/physical-education-2.webp",
    imageAlt:
      "Students gathered in formation on the campus playground for physical education at Jnana Bharathi School, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-physical-education-3",
    title: "PHYSICAL EDUCATION",
    category: "Sports",
    caption: "PHYSICAL EDUCATION",
    image: "/images/gallery/physical-education-3.webp",
    imageAlt:
      "Students performing coordinated warm-up exercises during physical education on campus",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-physical-education-4",
    title: "PHYSICAL EDUCATION",
    category: "Sports",
    caption: "PHYSICAL EDUCATION",
    image: "/images/gallery/physical-education-4.webp",
    imageAlt:
      "Physical education instructor guiding student drills on the school ground at Jnana Bharathi School",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-physical-education-5",
    title: "PHYSICAL EDUCATION",
    category: "Sports",
    caption: "PHYSICAL EDUCATION",
    image: "/images/gallery/physical-education-5.webp",
    imageAlt:
      "Students practicing arm-extension mass physical training drills at Jnana Bharathi School, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-physical-education-6",
    title: "PHYSICAL EDUCATION",
    category: "Sports",
    caption: "PHYSICAL EDUCATION",
    image: "/images/gallery/physical-education-6.webp",
    imageAlt:
      "Students performing stretching exercises during the Saturday Master Drill at Jnana Bharathi School",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-physical-education-7",
    title: "PHYSICAL EDUCATION",
    category: "Sports",
    caption: "PHYSICAL EDUCATION",
    image: "/images/gallery/physical-education-7.webp",
    imageAlt:
      "Students standing in disciplined rows during outdoor physical education training at Jnana Bharathi School",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-iit-foundation-1",
    title: "IIT Foundation",
    category: "IIT Foundation",
    caption: "IIT Foundation",
    image: "/images/gallery/iit-foundation-1.webp",
    imageAlt:
      "Jnana Bharathi Institution Simple Pendulum Experiment science learning poster",
    aspect: "tall",
    fit: "contain",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-iit-foundation-2",
    title: "IIT Foundation",
    category: "IIT Foundation",
    caption: "IIT Foundation",
    image: "/images/gallery/iit-foundation-2.webp",
    imageAlt:
      "Jnana Bharathi High School IIT JEE Orientation Class interactive session with IITians",
    aspect: "tall",
    fit: "contain",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-iit-foundation-3",
    title: "IIT Foundation",
    category: "IIT Foundation",
    caption: "IIT Foundation",
    image: "/images/gallery/iit-foundation-3.webp",
    imageAlt:
      "Jnana Bharathi High School IIT JEE YoY Objective Based Online Exam computer lab activity",
    aspect: "tall",
    fit: "contain",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-iit-foundation-4",
    title: "IIT Foundation",
    category: "IIT Foundation",
    caption: "IIT Foundation",
    image: "/images/gallery/iit-foundation-4.webp",
    imageAlt:
      "Jnana Bharathi Institution IIT JEE Based Exam -3 classroom assessment",
    aspect: "tall",
    fit: "contain",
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
    id: "gal-tour-1",
    title: "Birla Planetarium & Periyar Science Centre",
    category: "Educational Tours",
    caption:
      "Educational excursion highlights covering Birla Planetarium and Periyar Science & Technology Centre.",
    image: "/images/gallery/tour-1.webp",
    imageAlt:
      "Birla Planetarium and Periyar Science & Technology Centre educational tour collage",
    aspect: "wide",
    fit: "contain",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-tour-2",
    title: "Periyar Science & Technology Centre Visit",
    category: "Educational Tours",
    caption:
      "Students visiting Periyar Science and Technology Centre during the academic educational tour.",
    image: "/images/gallery/tour-2.webp",
    imageAlt:
      "Entrance facade of Periyar Science and Technology Centre visited during the Jnana Bharathi educational tour",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-tour-3",
    title: "Campus Briefing During Educational Tour",
    category: "Educational Tours",
    caption:
      "Students assembled attentively for a guided briefing along the educational tour route.",
    image: "/images/gallery/tour-3.webp",
    imageAlt:
      "Students listening to a guide during an outdoor educational tour briefing",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-tour-4",
    title: "Madras Crocodile Bank Trust Excursion",
    category: "Educational Tours",
    caption:
      "Jnana Bharathi students and teachers outside Madras Crocodile Bank Trust (Centre for Herpetology).",
    image: "/images/gallery/tour-4.webp",
    imageAlt:
      "Jnana Bharathi students group photo in front of Madras Crocodile Bank Trust",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-tour-5",
    title: "Mahabalipuram Heritage Monument Tour",
    category: "Educational Tours",
    caption:
      "Students and faculty exploring stone-carved heritage architecture at Mahabalipuram during the tour.",
    image: "/images/gallery/tour-5.webp",
    imageAlt:
      "Students and faculty posed in front of historic rock-cut monuments at Mahabalipuram",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-tour-6",
    title: "University & Engineering Campus Visit",
    category: "Educational Tours",
    caption:
      "Group photograph of Jnana Bharathi students and staff during the higher-education campus excursion.",
    image: "/images/gallery/tour-6.webp",
    imageAlt:
      "Jnana Bharathi students and faculty posing at an engineering college campus during educational tour",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-tour-7",
    title: "Coastal Beach Excursion",
    category: "Educational Tours",
    caption:
      "Joyful evening by the coastline for students and faculty during the school educational tour.",
    image: "/images/gallery/tour-7.webp",
    imageAlt:
      "Jnana Bharathi students enjoying waves at the beach with faculty during the educational tour",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-tour-8",
    title: "Aviation & Engineering Exhibit Visit",
    category: "Educational Tours",
    caption:
      "Students and teachers standing beside the IN235 aircraft display during the campus science visit.",
    image: "/images/gallery/tour-8.webp",
    imageAlt:
      "Students and teachers photographed next to aircraft exhibit IN235 during the educational tour",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-tour-9",
    title: "Anna Centenary Library Reading Session",
    category: "Educational Tours",
    caption:
      "Students seated in a reading circle inside the children's library wing during the tour.",
    image: "/images/gallery/tour-9.webp",
    imageAlt:
      "Students seated together reading books in a large library hall during the educational tour",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-cultural-event-1",
    title: "Cultural events",
    category: "School Events",
    caption: "Cultural events",
    image: "/images/gallery/cultural-event-1.webp",
    imageAlt:
      "Students performing patriotic cultural formation with the national flag at Jnana Bharathi School, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-cultural-event-2",
    title: "Cultural events",
    category: "School Events",
    caption: "Cultural events",
    image: "/images/gallery/cultural-event-2.webp",
    imageAlt:
      "Students presenting an Independence Day stage pyramid formation at Jnana Bharathi School",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-cultural-event-3",
    title: "Cultural events",
    category: "School Events",
    caption: "Cultural events",
    image: "/images/gallery/cultural-event-3.webp",
    imageAlt:
      "Students, teachers and school leadership celebrating with the Jnana Bharathi School banner on stage",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-cultural-event-4",
    title: "Cultural events",
    category: "School Events",
    caption: "Cultural events",
    image: "/images/gallery/cultural-event-4.webp",
    imageAlt:
      "Students performing a mythological drama on stage during school cultural events",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-cultural-event-5",
    title: "Cultural events",
    category: "School Events",
    caption: "Cultural events",
    image: "/images/gallery/cultural-event-5.webp",
    imageAlt:
      "Girl students performing traditional classical dance on stage at cultural events",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-cultural-event-6",
    title: "Cultural events",
    category: "School Events",
    caption: "Cultural events",
    image: "/images/gallery/cultural-event-6.webp",
    imageAlt:
      "Cultural troupe, faculty and guests holding the Jnana Bharathi School banner on stage",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-cultural-event-7",
    title: "Cultural events",
    category: "School Events",
    caption: "Cultural events",
    image: "/images/gallery/cultural-event-7.webp",
    imageAlt:
      "Students performing a traditional mythological dance-drama ensemble on stage",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-cultural-event-8",
    title: "Cultural events",
    category: "School Events",
    caption: "Cultural events",
    image: "/images/gallery/cultural-event-8.webp",
    imageAlt:
      "Students presenting a costumed cultural dance performance on stage",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-cultural-event-9",
    title: "Cultural events",
    category: "School Events",
    caption: "Cultural events",
    image: "/images/gallery/cultural-event-9.webp",
    imageAlt:
      "Students in traditional attire gathered on stage for school cultural programmes",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-cultural-event-10",
    title: "Cultural events",
    category: "School Events",
    caption: "Cultural events",
    image: "/images/gallery/cultural-event-10.webp",
    imageAlt:
      "Correspondent M. Ramesh Babu presenting a certificate to an NCC cadet during Independence Day celebrations",
    aspect: "tall",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-cultural-event-11",
    title: "Cultural events",
    category: "School Events",
    caption: "Cultural events",
    image: "/images/gallery/cultural-event-11.webp",
    imageAlt:
      "Students singing a group cultural recital in traditional attire on stage",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-cultural-event-12",
    title: "Cultural events",
    category: "School Events",
    caption: "Cultural events",
    image: "/images/gallery/cultural-event-12.webp",
    imageAlt:
      "Student welcoming Correspondent M. Ramesh Babu during Independence Day campus celebrations",
    aspect: "tall",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-cultural-event-13",
    title: "Cultural events",
    category: "School Events",
    caption: "Cultural events",
    image: "/images/gallery/cultural-event-13.webp",
    imageAlt:
      "Group photograph of Jnana Bharathi School student performers and teacher on stage",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-hostel-1",
    title: "Hostel pics",
    category: "Hostel",
    caption: "Hostel pics",
    image: "/images/gallery/hostel-1.webp",
    imageAlt:
      "Exterior view of the residential hostel building at Jnana Bharathi Institutions, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-hostel-2",
    title: "Hostel pics",
    category: "Hostel",
    caption: "Hostel pics",
    image: "/images/gallery/hostel-2.webp",
    imageAlt:
      "Clean tiled washroom bay inside the Jnana Bharathi residential hostel",
    aspect: "tall",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-hostel-3",
    title: "Hostel pics",
    category: "Hostel",
    caption: "Hostel pics",
    image: "/images/gallery/hostel-3.webp",
    imageAlt:
      "Clean Western restroom cubicle inside the student hostel facility",
    aspect: "tall",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-hostel-4",
    title: "Hostel pics",
    category: "Hostel",
    caption: "Hostel pics",
    image: "/images/gallery/hostel-4.webp",
    imageAlt:
      "Spacious residential hostel dormitory hall with storage shelves at Jnana Bharathi School",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-hostel-5",
    title: "Hostel pics",
    category: "Hostel",
    caption: "Hostel pics",
    image: "/images/gallery/hostel-5.webp",
    imageAlt:
      "Tiled individual bathing cubicles in the Jnana Bharathi student hostel",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-transport-1",
    title: "Transportation facility",
    category: "Transportation",
    caption: "Transportation facility",
    image: "/images/gallery/transportation-1.webp",
    imageAlt:
      "Elevated view of the Jnana Bharathi School bus fleet lined up on campus, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
  {
    id: "gal-transport-2",
    title: "Transportation facility",
    category: "Transportation",
    caption: "Transportation facility",
    image: "/images/gallery/transportation-2.webp",
    imageAlt:
      "Fleet of Jnana Bharathi school buses parked in front of the academic building, Kalyandurg",
    aspect: "wide",
    isRepresentativePlaceholder: false,
  },
];
