export interface CampusCelebrationItem {
  id: string;
  title: string;
  tag: string;
  caption: string;
  image: string;
  imageAlt: string;
  fitMode?: "cover" | "contain";
}

export const featuredCelebrationPhotos: CampusCelebrationItem[] = [
  {
    id: "celeb-teachers-tribute",
    title: "Teachers' Day Floral Tribute",
    tag: "Teachers' Day",
    caption:
      "Paying floral respects to Dr. Sarvepalli Radhakrishnan on Teachers' Day at Jnana Bharathi Institutions.",
    image: "/images/celebrations/teachers-day-tribute.webp",
    imageAlt:
      "Teachers and students offering floral tribute on Teachers' Day at Jnana Bharathi School",
  },
  {
    id: "celeb-teachers-card",
    title: "Students' Gratitude Greeting Book",
    tag: "Teachers' Day",
    caption:
      "Students presenting a handmade Teachers' Day appreciation book to school faculty.",
    image: "/images/celebrations/teachers-day-card.webp",
    imageAlt:
      "Students presenting a handmade Teachers' Day greeting book to teachers on campus",
  },
];

export const communityAndWellnessPhotos: CampusCelebrationItem[] = [
  {
    id: "celeb-teachers-signing",
    title: "Faculty Signing Appreciation Notes",
    tag: "Teachers' Day",
    caption:
      "Faculty members signing messages in the student-crafted Teachers' Day memory book.",
    image: "/images/celebrations/teachers-day-signing.webp",
    imageAlt:
      "Teacher signing students' handmade Teachers' Day greeting book during outdoor celebration",
  },
  {
    id: "celeb-yoga-session",
    title: "Mass Yoga & Wellness Practice",
    tag: "Yoga & Fitness",
    caption:
      "Students practicing seated yoga and breathing discipline together on the campus ground.",
    image: "/images/celebrations/yoga-session.webp",
    imageAlt:
      "Students seated in rows practicing yoga exercises on the Jnana Bharathi School ground",
  },
  {
    id: "celeb-team-pride",
    title: "House Uniform & Campus Spirit",
    tag: "Student Spirit",
    caption:
      "Students and mentor celebrating teamwork, discipline and school pride.",
    image: "/images/celebrations/student-team-pride.webp",
    imageAlt:
      "Teacher and students in purple house uniforms giving thumbs-up at Jnana Bharathi School",
  },
];

export const portraitCelebrationHighlights: CampusCelebrationItem[] = [
  {
    id: "celeb-ind-1",
    title: "Independence Day Medal Award",
    tag: "Independence Day",
    caption:
      "Correspondent M. Ramesh Babu honoring a student medalist on the Independence Day stage.",
    image: "/images/celebrations/independence-medal-1.webp",
    imageAlt:
      "Correspondent M. Ramesh Babu presenting a medal to a girl student during Independence Day celebrations",
    fitMode: "cover",
  },
  {
    id: "celeb-ind-2",
    title: "Stage Recognition & NCC Guard",
    tag: "Independence Day",
    caption:
      "Girl student receiving a medal from Correspondent M. Ramesh Babu with NCC cadets on stage.",
    image: "/images/celebrations/independence-medal-2.webp",
    imageAlt:
      "Girl student receiving a medal from Correspondent M. Ramesh Babu with NCC cadets behind",
    fitMode: "cover",
  },
  {
    id: "celeb-spell-bee",
    title: "Spell Bee Competition 2026 — Class 8",
    tag: "House Competition",
    caption:
      "Aryabhatta House (Winners) & C.V. Raman House (Runners-Up) in the Class 8 Spell Bee Competition.",
    image: "/images/celebrations/spell-bee-poster.webp",
    imageAlt:
      "Jnana Bharathi High School Class 8 Spell Bee Competition 2026 Winners and Runners-Up poster",
    fitMode: "contain",
  },
  {
    id: "celeb-peer-study",
    title: "Collaborative Peer Reading",
    tag: "Peer Learning",
    caption:
      "Students discussing lessons and textbooks together at a campus corridor study table.",
    image: "/images/celebrations/peer-study-corridor.webp",
    imageAlt:
      "Students reading and reviewing textbooks together at a study table on campus",
    fitMode: "cover",
  },
];

export const allCampusCelebrationItems: CampusCelebrationItem[] = [
  ...featuredCelebrationPhotos,
  ...communityAndWellnessPhotos,
  ...portraitCelebrationHighlights,
];
