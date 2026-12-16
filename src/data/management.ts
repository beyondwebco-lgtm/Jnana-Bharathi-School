export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  portraitImage: string | null;
  portraitAlt: string;
}

export const managementLeadership: LeadershipMember[] = [
  {
    id: "m-ramesh-babu",
    name: "M. Ramesh Babu",
    role: "Correspondent & Management",
    initials: "MR",
    portraitImage: "/images/management/m-ramesh-babu.webp",
    portraitAlt:
      "Portrait of M. Ramesh Babu, Correspondent & Management at Jnana Bharathi Institutions",
  },
  {
    id: "m-sasikala",
    name: "M. Sasikala",
    role: "Management",
    initials: "MS",
    portraitImage: "/images/management/m-sasikala.webp",
    portraitAlt:
      "Portrait of M. Sasikala, Management at Jnana Bharathi Institutions",
  },
  {
    id: "b-srisaila",
    name: "B. Srisaila",
    role: "Headmaster",
    initials: "BS",
    portraitImage: "/images/management/b-srisaila.webp",
    portraitAlt:
      "Portrait of B. Srisaila, Headmaster at Jnana Bharathi Institutions",
  },
  {
    id: "shaheedha",
    name: "Shaheedha",
    role: "Junior College Principal",
    initials: "SH",
    portraitImage: "/images/management/shaheedha.webp",
    portraitAlt:
      "Portrait of Shaheedha, Junior College Principal at Jnana Bharathi Institutions",
  },
];
