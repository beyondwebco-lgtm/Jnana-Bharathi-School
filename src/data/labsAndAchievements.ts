export interface LabOrAchievementItem {
  id: string;
  title: string;
  tag: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export const handsOnFacilitiesPhotos: LabOrAchievementItem[] = [
  {
    id: "lab-science",
    title: "Science & Biology Laboratory",
    tag: "Practical Science",
    caption:
      "Well-equipped science laboratory with preserved biological specimens, slides and reagents for hands-on learning.",
    image: "/images/achievements/science-lab.webp",
    imageAlt:
      "Science laboratory table with preserved specimens, glass jars and microscope slides at Jnana Bharathi School",
  },
  {
    id: "lab-electronics",
    title: "Practical Electronics & Campaign Activity",
    tag: "Applied Learning",
    caption:
      "Students participating in hands-on electrical and electronics awareness activities in the classroom.",
    image: "/images/achievements/practical-electronics.webp",
    imageAlt:
      "Students holding electrical switches, wires and electronics kits during a practical school session",
  },
  {
    id: "lab-sports-room",
    title: "Sports Equipment & Indoor Games Room",
    tag: "Athletics & Indoor Sports",
    caption:
      "Dedicated sports room stocked with cricket kits, helmets, carrom boards, footballs, volleyballs and training cones.",
    image: "/images/achievements/sports-equipment-room.webp",
    imageAlt:
      "School sports room equipped with cricket bats, helmets, footballs, cones and carrom boards",
  },
  {
    id: "lab-music-room",
    title: "Music & Cultural Arts Room",
    tag: "Performing Arts",
    caption:
      "Dedicated music room featuring acoustic guitars, electronic keyboards, tablas, drums and percussion instruments.",
    image: "/images/achievements/music-room.webp",
    imageAlt:
      "Music room with guitars, keyboards, tablas and drums at Jnana Bharathi Institutions",
  },
];

export const studentAwardsAndHonoursPhotos: LabOrAchievementItem[] = [
  {
    id: "award-trophy-group",
    title: "Championship Trophy Presentation",
    tag: "Team Victory",
    caption:
      "Students, Headmaster B. Srisaila, faculty and guests celebrating with the championship trophy on campus.",
    image: "/images/achievements/trophy-winners-group.webp",
    imageAlt:
      "Group of students and faculty holding a championship trophy at Jnana Bharathi School",
  },
  {
    id: "award-medals-1",
    title: "Medal Winners with Correspondent",
    tag: "Medalists",
    caption:
      "Young medal winners honored by Correspondent M. Ramesh Babu and faculty on the school campus.",
    image: "/images/achievements/medal-winners-1.webp",
    imageAlt:
      "Three boys displaying medals alongside Correspondent M. Ramesh Babu and faculty",
  },
  {
    id: "award-medals-2",
    title: "High School Achievers Recognition",
    tag: "Medalists",
    caption:
      "High school medalists recognized by Correspondent M. Ramesh Babu and physical education staff.",
    image: "/images/achievements/medal-winners-2.webp",
    imageAlt:
      "High school students standing with Correspondent M. Ramesh Babu and faculty after medal recognition",
  },
  {
    id: "award-cert-1",
    title: "Merit Certificate Felicitation",
    tag: "Certificate Award",
    caption:
      "Student receiving a merit certificate from school management on campus.",
    image: "/images/achievements/certificate-award-1.webp",
    imageAlt:
      "Girl student receiving a certificate of achievement on the Jnana Bharathi School ground",
  },
  {
    id: "award-cert-2",
    title: "Student Achievement Certificate",
    tag: "Certificate Award",
    caption:
      "Young student honored with a certificate of recognition for school activities.",
    image: "/images/achievements/certificate-award-2.webp",
    imageAlt:
      "Young girl student receiving a certificate of achievement on the school playground",
  },
  {
    id: "award-cert-3",
    title: "Co-Curricular Award Presentation",
    tag: "Certificate Award",
    caption:
      "Student presented with a certificate of merit during campus morning recognition.",
    image: "/images/achievements/certificate-award-3.webp",
    imageAlt:
      "Boy student receiving a merit certificate on the Jnana Bharathi School campus",
  },
];

export const allLabsAndAchievementsPhotos: LabOrAchievementItem[] = [
  ...handsOnFacilitiesPhotos,
  ...studentAwardsAndHonoursPhotos,
];
