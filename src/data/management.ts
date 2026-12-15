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
    portraitImage: null,
    portraitAlt:
      "Official portrait placeholder for M. Ramesh Babu, Correspondent & Management — photograph pending",
  },
  {
    id: "m-sasikala",
    name: "M. Sasikala",
    role: "Management",
    initials: "MS",
    portraitImage: null,
    portraitAlt:
      "Official portrait placeholder for M. Sasikala, Management — photograph pending",
  },
  {
    id: "b-srisaila",
    name: "B. Srisaila",
    role: "Headmaster",
    initials: "BS",
    portraitImage: null,
    portraitAlt:
      "Official portrait placeholder for B. Srisaila, Headmaster — photograph pending",
  },
  {
    id: "shaheedha",
    name: "Shaheedha",
    role: "Junior College Principal",
    initials: "SH",
    portraitImage: null,
    portraitAlt:
      "Official portrait placeholder for Shaheedha, Junior College Principal — photograph pending",
  },
];
