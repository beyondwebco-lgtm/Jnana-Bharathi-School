export interface LeadershipMember {
  id: string;
  name: string;
  qualification: string;
  role: string;
  initials: string;
  portraitImage: string | null;
  portraitAlt: string;
}

export const managementLeadership: LeadershipMember[] = [
  {
    id: "m-ramesh-babu",
    name: "M. Ramesh Babu",
    qualification: "M.A., M.Sc., M.Ed., M.Phil.",
    role: "Correspondent & Management",
    initials: "MR",
    portraitImage: "/images/management/m-ramesh-babu.webp",
    portraitAlt:
      "Portrait of M. Ramesh Babu, Correspondent & Management at Jnana Bharathi Institutions",
  },
  {
    id: "m-sasikala",
    name: "M. Sasikala",
    qualification: "B.A. Graduation",
    role: "Management",
    initials: "MS",
    portraitImage: "/images/management/m-sasikala.webp",
    portraitAlt:
      "Portrait of M. Sasikala, Management at Jnana Bharathi Institutions",
  },
  {
    id: "b-srisaila",
    name: "B. Srisaila",
    qualification: "M.Sc., B.Ed.",
    role: "Headmaster",
    initials: "BS",
    portraitImage: "/images/management/b-srisaila.webp",
    portraitAlt:
      "Portrait of B. Srisaila, Headmaster at Jnana Bharathi Institutions",
  },
  {
    id: "shaheedha",
    name: "S. Shaheedha",
    qualification: "M.A., B.Ed.",
    role: "Junior College Principal",
    initials: "SS",
    portraitImage: "/images/management/shaheedha.webp",
    portraitAlt:
      "Portrait of S. Shaheedha, Junior College Principal at Jnana Bharathi Institutions",
  },
];
