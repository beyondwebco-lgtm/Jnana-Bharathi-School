export interface ShowcaseMediaItem {
  id: string;
  title: string;
  tag: string;
  caption: string;
  image: string;
  imageAlt: string;
  group: "assembly" | "milestones";
}

export const campusDrillAndAssemblyPhotos: ShowcaseMediaItem[] = [
  {
    id: "showcase-assembly",
    title: "Morning School Assembly",
    tag: "Discipline & Values",
    caption:
      "Students standing in disciplined formation for the morning assembly in front of the main campus building.",
    image: "/images/highlights/morning-assembly.webp",
    imageAlt:
      "Students gathered in disciplined lines for morning assembly at Jnana Bharathi School, Kalyandurg",
    group: "assembly",
  },
  {
    id: "showcase-pt-1",
    title: "Mass Physical Training Drill",
    tag: "Physical Fitness",
    caption:
      "Students performing synchronized warm-up and arm-extension drills on the school ground.",
    image: "/images/highlights/pt-drill-1.webp",
    imageAlt:
      "Students performing synchronized physical training drills on the school playground",
    group: "assembly",
  },
  {
    id: "showcase-pt-2",
    title: "Morning Exercise & Stretching",
    tag: "Active Health",
    caption:
      "Guided physical education exercises encouraging flexibility, stamina and active daily habits.",
    image: "/images/highlights/pt-drill-2.webp",
    imageAlt:
      "Students performing morning stretching and physical exercises under teacher supervision",
    group: "assembly",
  },
  {
    id: "showcase-gathering",
    title: "Campus Ground Ceremonial Gathering",
    tag: "School Spirit",
    caption:
      "Students assembled around the national flag on the main sports ground at Jnana Bharathi Institutions.",
    image: "/images/highlights/ground-gathering.webp",
    imageAlt:
      "Aerial view of students gathered around the national flag on the Jnana Bharathi School sports ground",
    group: "assembly",
  },
];

export const academicMilestonePosters: ShowcaseMediaItem[] = [
  {
    id: "showcase-iit-poster",
    title: "Students Writing IIT Online Exam",
    tag: "IIT Foundation",
    caption:
      "Jnana Bharathi High School students taking computer-based IIT foundation examinations.",
    image: "/images/highlights/iit-exam-poster.webp",
    imageAlt:
      "Jnana Bharathi High School students writing IIT online examinations in the computer laboratory",
    group: "milestones",
  },
  {
    id: "showcase-fa1-rankers",
    title: "FA-1 Rankers 2026–27",
    tag: "Academic Achievers",
    caption:
      "Jnana Bharathi High School, Dodagatta Road, Kalyandurg — FA-1 Rankers 2026–27 felicitation board.",
    image: "/images/highlights/fa1-rankers-2026-27.webp",
    imageAlt:
      "Jnana Bharathi High School FA-1 Rankers 2026-27 student achievers collage",
    group: "milestones",
  },
  {
    id: "showcase-iit-online",
    title: "IIT-Based Online Examination",
    tag: "Computer-Based Testing",
    caption:
      "Students completing IIT-based online assessments in the school's computer lab.",
    image: "/images/highlights/iit-online-exam.webp",
    imageAlt:
      "Students taking IIT-based online exams at desktop systems in Jnana Bharathi High School",
    group: "milestones",
  },
];

export const allCampusShowcaseItems: ShowcaseMediaItem[] = [
  ...campusDrillAndAssemblyPhotos,
  ...academicMilestonePosters,
];
