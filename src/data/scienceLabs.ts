export interface ScienceLabPhoto {
  id: string;
  title: string;
  tag: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface ScienceLabGroup {
  id: "chemistry" | "physics" | "biology";
  heading: string;
  subtitle: string;
  columnsClass: string;
  items: ScienceLabPhoto[];
}

export const scienceLabGroups: ScienceLabGroup[] = [
  {
    id: "chemistry",
    heading: "Chemistry Laboratory",
    subtitle:
      "Titration benches, burette stands, test tube racks and chemical reagents for practical experimentation.",
    columnsClass: "grid-cols-1 md:grid-cols-3",
    items: [
      {
        id: "chem-1",
        title: "Twin Chemistry Lab Benches",
        tag: "Chemistry Lab",
        caption:
          "Spacious chemistry workbenches equipped with titration stands, burettes and glassware.",
        image: "/images/science-labs/chemistry-lab-1.webp",
        imageAlt:
          "Chemistry laboratory benches with titration stands, test tubes and reagents at Jnana Bharathi School",
      },
      {
        id: "chem-2",
        title: "Titration & Volumetric Setup",
        tag: "Chemistry Lab",
        caption:
          "Dedicated burette stands, reagent bottles and volumetric glassware for analytical experiments.",
        image: "/images/science-labs/chemistry-lab-2.webp",
        imageAlt:
          "Close-up of chemistry titration apparatus and reagent bottles in the school laboratory",
      },
      {
        id: "chem-3",
        title: "Reagents & Chemical Apparatus",
        tag: "Chemistry Lab",
        caption:
          "Organized reagent shelving, heating burners and chemical apparatus cabinet.",
        image: "/images/science-labs/chemistry-lab-3.webp",
        imageAlt:
          "Chemistry laboratory reagent shelves and apparatus cabinet at Jnana Bharathi School",
      },
    ],
  },
  {
    id: "physics",
    heading: "Physics Laboratory",
    subtitle:
      "Optical benches, electrical circuits, physical balances, pendulums and precision measuring instruments.",
    columnsClass: "grid-cols-1 md:grid-cols-3",
    items: [
      {
        id: "phys-1",
        title: "Electrical Circuits & Balances",
        tag: "Physics Lab",
        caption:
          "Physics workstations with power supplies, circuit boards, analytical balances and vernier calipers.",
        image: "/images/science-labs/physics-lab-1.webp",
        imageAlt:
          "Physics laboratory table with electrical circuit kits, power supplies and balances",
      },
      {
        id: "phys-2",
        title: "Mechanics, Optics & Electronics",
        tag: "Physics Lab",
        caption:
          "Apparatus for resistance measurement, travelling microscope experiments and mechanics.",
        image: "/images/science-labs/physics-lab-2.webp",
        imageAlt:
          "Physics lab equipment including electrical meters, travelling microscope and balances",
      },
      {
        id: "phys-3",
        title: "Pendulum & Analytical Balance Bench",
        tag: "Physics Lab",
        caption:
          "Simple pendulum rigs, stop clocks, analytical beam balances and circuit apparatus.",
        image: "/images/science-labs/physics-lab-3.webp",
        imageAlt:
          "Physics laboratory pendulum apparatus, stop clock and wooden beam balances",
      },
    ],
  },
  {
    id: "biology",
    heading: "Biology Laboratory & Microscopes",
    subtitle:
      "Optical microscopes, botanical and zoological preserved specimens, anatomical models and visual charts.",
    columnsClass: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    items: [
      {
        id: "bio-1",
        title: "Preserved Specimen Collection",
        tag: "Biology Lab",
        caption:
          "Display of preserved botanical and zoological specimens in labeled glass jars.",
        image: "/images/science-labs/biology-lab-1.webp",
        imageAlt:
          "Row of preserved biological specimens in glass jars in the Jnana Bharathi biology lab",
      },
      {
        id: "bio-2",
        title: "Optical Microscopes Cabinet",
        tag: "Biology Lab",
        caption:
          "Compound optical microscopes stored cleanly for cell and tissue observation.",
        image: "/images/science-labs/biology-lab-2.webp",
        imageAlt:
          "Wooden cabinet stocked with compound optical microscopes in the biology laboratory",
      },
      {
        id: "bio-3",
        title: "Anatomy Model & Wall Charts",
        tag: "Biology Lab",
        caption:
          "Skeletal model and detailed biological system charts supporting visual instruction.",
        image: "/images/science-labs/biology-lab-3.webp",
        imageAlt:
          "Biology laboratory wall featuring skeletal anatomy model and educational wall charts",
      },
      {
        id: "bio-4",
        title: "Botanical & Zoological Jars",
        tag: "Biology Lab",
        caption:
          "Labeled biological specimen jars enabling close-up observation of organisms.",
        image: "/images/science-labs/biology-lab-4.webp",
        imageAlt:
          "Close-up of preserved biological specimen jars on the biology laboratory bench",
      },
    ],
  },
];

export const allScienceLabPhotos: ScienceLabPhoto[] = scienceLabGroups.flatMap(
  (group) => group.items
);
