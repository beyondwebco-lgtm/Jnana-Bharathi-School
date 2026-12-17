export interface HeroSlide {
  id: string;
  slideTitle: string;
  eyebrow: string;
  headline: string;
  description: string;
  highlight: string;
  image: string;
  imageAlt: string;
  placeholderLabel: string;
}

export interface InstitutionalHighlight {
  id: string;
  value: string;
  label: string;
  detail: string;
  iconName: "award" | "calendar" | "graduation-cap" | "cpu";
}

export interface SkillProgramme {
  id: string;
  title: string;
  focus: string;
  description: string;
  iconName:
    | "message-circle"
    | "calculator"
    | "sparkles"
    | "palette"
    | "mic"
    | "lightbulb";
}

export interface TimelineMilestone {
  id: string;
  period: string;
  title: string;
  description: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "academic-excellence",
    slideTitle: "Academic Excellence Since 1990",
    eyebrow: "ESTABLISHED IN JUNE 1990",
    headline: "Inspiring Young Minds.\nBuilding Brighter Futures.",
    description:
      "Empowering generations through quality education, academic excellence, discipline, innovation and holistic student development.",
    highlight: "36+ Years of Educational Excellence",
    image: "/images/campus/hero-campus.webp",
    imageAlt:
      "Representative architectural visual of Jnana Bharathi Institutions campus — official school photograph pending",
    placeholderLabel: "Representative Campus Visual — Official Photo Pending",
  },
  {
    id: "future-ready",
    slideTitle: "Empowering Future-Ready Students",
    eyebrow: "ESTABLISHED IN JUNE 1990",
    headline: "Inspiring Young Minds.\nBuilding Brighter Futures.",
    description:
      "Combining strong academic foundations with digital classrooms, interactive panels, robotics, artificial intelligence and coding.",
    highlight: "36+ Years of Educational Excellence",
    image: "/images/academics/hero-innovation.webp",
    imageAlt:
      "Representative visual of digital classroom, robotics and technology-enabled learning — official school photograph pending",
    placeholderLabel:
      "Representative Technology Visual — Official Photo Pending",
  },
  {
    id: "beyond-classroom",
    slideTitle: "Education Beyond the Classroom",
    eyebrow: "ESTABLISHED IN JUNE 1990",
    headline: "Inspiring Young Minds.\nBuilding Brighter Futures.",
    description:
      "Nurturing character, leadership, creativity and confidence through NCC training, sports, creative arts and educational tours.",
    highlight: "36+ Years of Educational Excellence",
    image: "/images/campus/hero-student-life.webp",
    imageAlt:
      "Representative visual of NCC, sports and holistic student activities — official school photograph pending",
    placeholderLabel:
      "Representative Student Life Visual — Official Photo Pending",
  },
];

export const institutionalHighlights: InstitutionalHighlight[] = [
  {
    id: "experience",
    value: "36+",
    label: "Years of Educational Experience",
    detail: "Serving students and families in Kalyandurg from 1990 to 2026.",
    iconName: "award",
  },
  {
    id: "established",
    value: "1990",
    label: "Established in June 1990",
    detail: "More than three decades of dedicated institutional heritage.",
    iconName: "calendar",
  },
  {
    id: "levels",
    value: "Primary–Secondary",
    label: "Primary to Secondary Education",
    detail: "Structured academic foundations with IIT-JEE Foundation coaching.",
    iconName: "graduation-cap",
  },
  {
    id: "future",
    value: "Future-Ready",
    label: "Future-Ready Learning",
    detail: "Digital classrooms, robotics, AI, coding and practical learning.",
    iconName: "cpu",
  },
];

export const aboutPillars: string[] = [
  "Academic Excellence",
  "Discipline and Values",
  "Practical Learning",
  "Modern Educational Technology",
  "Holistic Student Development",
];

export const skillProgrammes: SkillProgramme[] = [
  {
    id: "spoken-english",
    title: "Spoken English Training",
    focus: "Fluency & Confidence",
    description:
      "Structured spoken English practice that builds vocabulary, pronunciation clarity and everyday conversational confidence.",
    iconName: "message-circle",
  },
  {
    id: "abacus",
    title: "Abacus",
    focus: "Mental Arithmetic & Focus",
    description:
      "Guided abacus training designed to strengthen concentration, memory retention and mental calculation speed from an early age.",
    iconName: "calculator",
  },
  {
    id: "vedic-maths",
    title: "Vedic Mathematics",
    focus: "Analytical Agility",
    description:
      "Systematic Vedic Mathematics techniques that make numerical problem-solving faster, intuitive and enjoyable for learners.",
    iconName: "sparkles",
  },
  {
    id: "drawing-arts",
    title: "Drawing and Creative Arts",
    focus: "Imagination & Expression",
    description:
      "Creative art sessions encouraging visual imagination, observational skill, patience and original artistic expression.",
    iconName: "palette",
  },
  {
    id: "communication",
    title: "Communication Skills",
    focus: "Articulation & Poise",
    description:
      "Focused skill development in listening, public speaking and clear self-expression across classroom and co-curricular settings.",
    iconName: "mic",
  },
  {
    id: "practical-learning",
    title: "Practical Learning",
    focus: "Concept Application",
    description:
      "Hands-on, activity-oriented learning that connects classroom concepts with real-world understanding and inquiry.",
    iconName: "lightbulb",
  },
];

export const studentActivitiesHighlights: string[] = [
  "NCC Training for Boys and Girls",
  "Sports and Physical Education",
  "Drawing and Creative Arts",
  "Educational Tours",
  "Extracurricular Activities",
  "Teamwork and Leadership Development",
];

export const educationalJourney: TimelineMilestone[] = [
  {
    id: "1990-beginning",
    period: "June 1990 – The Beginning",
    title: "Foundation in Kalyandurg",
    description:
      "Jnana Bharathi Institutions began its educational journey in Kalyandurg, Andhra Pradesh, with a vision of providing quality education.",
  },
  {
    id: "1990-2026-legacy",
    period: "1990–2026 – A Legacy of Excellence",
    title: "Three Decades of Commitment",
    description:
      "More than three decades of commitment to academic excellence, discipline and student development.",
  },
  {
    id: "today-future-ready",
    period: "Today – Future-Ready Education",
    title: "Tradition Meets Modern Innovation",
    description:
      "Combining strong academic foundations with digital classrooms, robotics, artificial intelligence, coding and practical learning.",
  },
];

export const whyChooseReasons: string[] = [
  "36+ Years of Educational Experience",
  "Quality Primary and Secondary Education",
  "IIT-JEE Foundation Coaching",
  "Digital Classrooms and Interactive Panels",
  "Robotics, AI and Coding",
  "Computer Education",
  "Spoken English Training",
  "Abacus and Vedic Mathematics",
  "NCC for Boys and Girls",
  "Sports and Physical Education",
  "Library Facilities",
  "Hostel Facilities",
  "Transportation Facilities",
  "Academic Enrichment Programmes",
  "Holistic Student Development",
];
