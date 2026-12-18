export interface AcademicProgramme {
  id: string;
  title: string;
  shortTag: string;
  summary: string;
  details: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  href: string;
  isRepresentativePlaceholder?: boolean;
}

export interface TechInitiative {
  id: string;
  title: string;
  description: string;
  learningOutcomes: string[];
  iconName:
    | "bot"
    | "brain-circuit"
    | "code-2"
    | "monitor"
    | "presentation"
    | "touchpad";
}

export const academicProgrammes: AcademicProgramme[] = [
  {
    id: "primary-education",
    title: "Primary Education",
    shortTag: "Foundational Stage",
    summary:
      "Building strong academic foundations through engaging learning, creativity and personal development.",
    details:
      "At the primary level, students develop core literacy, numeracy, curiosity, good habits and communication confidence in an encouraging and disciplined environment.",
    highlights: [
      "Strong foundational reading, writing and numeracy",
      "Activity-based and practical learning methods",
      "Spoken English, Abacus and Creative Arts integration",
      "Personal discipline, values and classroom engagement",
    ],
    image: "/images/academics/primary-education.webp",
    imageAlt:
      "Primary Education — Concept Based Learning, Interactive Activities and Holistic Development at Jnana Bharathi School",
    href: "/academics#primary-education",
    isRepresentativePlaceholder: false,
  },
  {
    id: "secondary-education",
    title: "Secondary Education",
    shortTag: "High School Stage",
    summary:
      "Developing academic knowledge, analytical thinking, discipline and confidence.",
    details:
      "Secondary education sharpens subject mastery across languages, mathematics, sciences and social studies while cultivating structured study habits, critical reasoning and self-confidence.",
    highlights: [
      "Concept clarity across core academic subjects",
      "Analytical thinking and structured problem solving",
      "Digital classrooms and interactive panel instruction",
      "Balanced focus on academics, NCC, sports and values",
    ],
    image: "/images/academics/secondary-education.webp",
    imageAlt:
      "Secondary Education — Academic Excellence, Exam Preparation and Career Guidance at Jnana Bharathi School",
    href: "/academics#secondary-education",
    isRepresentativePlaceholder: false,
  },
  {
    id: "iit-jee-foundation",
    title: "IIT-JEE Foundation Coaching",
    shortTag: "Competitive Readiness",
    summary:
      "Strengthening conceptual understanding, mathematical skills, scientific thinking and problem-solving abilities.",
    details:
      "Integrated foundation coaching helps students go beyond rote memorization by building deep conceptual understanding in mathematics and sciences for future competitive pathways.",
    highlights: [
      "Deep conceptual mastery in Mathematics and Science",
      "Structured analytical and logical problem-solving practice",
      "Vedic Mathematics and quantitative reasoning support",
      "Progressive preparation aligned with school academics",
    ],
    image: "/images/academics/iit-jee-foundation.webp",
    imageAlt:
      "IIT-JEE Foundation Coaching — Strong Concept Building, Problem-Solving Skills and Early Start at Jnana Bharathi School",
    href: "/academics/iit-jee-foundation",
    isRepresentativePlaceholder: false,
  },
  {
    id: "junior-college",
    title: "Jnana Bharathi Junior College",
    shortTag: "Intermediate Education",
    summary:
      "Intermediate courses across MPC, BiPC, CEC and MEC streams focused on discipline and higher-education readiness.",
    details:
      "Jnana Bharathi Junior College offers structured Intermediate education in MPC, BiPC, CEC and MEC groups, combining subject depth, laboratory practice and dedicated academic guidance.",
    highlights: [
      "Intermediate streams: MPC, BiPC, CEC and MEC",
      "Concept mastery with dedicated faculty mentorship",
      "Focused preparation for board exams and higher studies",
      "Structured campus discipline and supportive learning environment",
    ],
    image: "/images/academics/junior-college.webp",
    imageAlt:
      "Jnana Bharathi Junior College campus building offering Intermediate MPC, BiPC, CEC and MEC streams",
    href: "/academics#junior-college",
    isRepresentativePlaceholder: false,
  },
];

export const technologyInitiatives: TechInitiative[] = [
  {
    id: "robotics",
    title: "Robotics",
    description:
      "Encouraging innovation, logical thinking and practical problem-solving.",
    learningOutcomes: [
      "Hands-on experimentation with structured logic",
      "Design thinking and practical troubleshooting",
      "Collaborative project-based curiosity",
    ],
    iconName: "bot",
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    description:
      "Introducing students to emerging technologies and future learning opportunities.",
    learningOutcomes: [
      "Foundational awareness of AI concepts",
      "Understanding how intelligent tools shape modern fields",
      "Responsible and thoughtful technology literacy",
    ],
    iconName: "brain-circuit",
  },
  {
    id: "coding",
    title: "Coding",
    description:
      "Developing computational thinking, creativity and programming skills.",
    learningOutcomes: [
      "Step-by-step algorithmic and computational thinking",
      "Structured logic and creative digital problem-solving",
      "Practical coding exercises suited to school learners",
    ],
    iconName: "code-2",
  },
  {
    id: "computer-education",
    title: "Computer Education",
    description: "Providing computer knowledge and practical training.",
    learningOutcomes: [
      "Essential digital fluency and practical lab sessions",
      "Structured keyboarding, productivity and computing basics",
      "Guided supervised computer lab practice",
    ],
    iconName: "monitor",
  },
  {
    id: "digital-classrooms",
    title: "Digital Classrooms",
    description:
      "Enhancing classroom learning through modern digital teaching methods.",
    learningOutcomes: [
      "Visual concept explanations for clearer understanding",
      "Modern multimedia integration with classroom teaching",
      "Consistent engagement across academic subjects",
    ],
    iconName: "presentation",
  },
  {
    id: "interactive-panels",
    title: "Interactive Panels",
    description:
      "Creating engaging and interactive educational experiences.",
    learningOutcomes: [
      "Dynamic visual demonstrations in the classroom",
      "Interactive participation during lessons",
      "Clear diagrams and guided collaborative learning",
    ],
    iconName: "touchpad",
  },
];
