export interface CompetitionPhotoItem {
  id: string;
  title: string;
  tag: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export const recognitionGroupPhotos: CompetitionPhotoItem[] = [
  {
    id: "comp-eenadu-group",
    title: "Eenadu Talent Competition Winners",
    tag: "Eenadu Pratibha Potilu",
    caption:
      "Student certificate and prize recipients alongside faculty members in front of the Eenadu Talent Competition banner.",
    image: "/images/competitions/eenadu-winners-group.webp",
    imageAlt:
      "Students holding Eenadu talent competition certificates with faculty at Jnana Bharathi School",
  },
  {
    id: "comp-campus-felicitation",
    title: "Campus Student Felicitation",
    tag: "Student Achievement",
    caption:
      "Correspondent M. Ramesh Babu and faculty recognizing student achievers on the Jnana Bharathi School campus.",
    image: "/images/competitions/campus-felicitation.webp",
    imageAlt:
      "Correspondent M. Ramesh Babu and teacher recognizing student achievers at Jnana Bharathi School",
  },
];

export const recognitionPortraitPhotos: CompetitionPhotoItem[] = [
  {
    id: "comp-eenadu-award-1",
    title: "Certificate & Prize Presentation",
    tag: "Talent Recognition",
    caption:
      "Student receiving an Eenadu Pratibha Patava Potilu certificate and prize kit.",
    image: "/images/competitions/eenadu-award-1.webp",
    imageAlt:
      "Girl student receiving Eenadu talent competition certificate and prize kit from faculty",
  },
  {
    id: "comp-eenadu-award-2",
    title: "Student Merit Felicitation",
    tag: "Talent Recognition",
    caption:
      "Student honored with a certificate and prize kit during the Eenadu Talent Competition.",
    image: "/images/competitions/eenadu-award-2.webp",
    imageAlt:
      "Boy student receiving Eenadu talent competition certificate and prize kit",
  },
  {
    id: "comp-eenadu-award-3",
    title: "Young Achiever Award",
    tag: "Talent Recognition",
    caption:
      "Young student receiving recognition for participation and performance in talent competitions.",
    image: "/images/competitions/eenadu-award-3.webp",
    imageAlt:
      "Young student receiving Eenadu talent competition certificate and gift kit",
  },
];

export const outdoorAndArtsCompetitionPhotos: CompetitionPhotoItem[] = [
  {
    id: "comp-pencil-shading",
    title: "Learn Pencil Shading Showcase",
    tag: "Creative Arts",
    caption:
      "Students displaying their pencil shading art books and creative illustrations.",
    image: "/images/competitions/pencil-shading-group.webp",
    imageAlt:
      "Group of Jnana Bharathi School students holding pencil shading art books",
  },
  {
    id: "comp-outdoor-1",
    title: "Outdoor Talent Competition",
    tag: "Campus Event",
    caption:
      "Students participating in the outdoor drawing and writing competition on campus grounds.",
    image: "/images/competitions/outdoor-competition-1.webp",
    imageAlt:
      "Students seated outdoors under campus trees participating in a drawing competition",
  },
  {
    id: "comp-outdoor-2",
    title: "Creative Writing & Drawing Session",
    tag: "Campus Event",
    caption:
      "Focused participation by students across grades during the outdoor competition.",
    image: "/images/competitions/outdoor-competition-2.webp",
    imageAlt:
      "Students focused on writing and sketching outdoors during a school competition",
  },
  {
    id: "comp-outdoor-3",
    title: "Inter-House Creative Participation",
    tag: "Campus Event",
    caption:
      "Faculty supervising students during the large outdoor Eenadu talent competition on campus.",
    image: "/images/competitions/outdoor-competition-3.webp",
    imageAlt:
      "Faculty supervising students participating in an outdoor drawing and writing event",
  },
];

export const allCompetitionPhotos: CompetitionPhotoItem[] = [
  ...recognitionGroupPhotos,
  ...recognitionPortraitPhotos,
  ...outdoorAndArtsCompetitionPhotos,
];
