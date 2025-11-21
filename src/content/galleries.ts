export type GalleryEntry = {
  title: string;
  slug: string;
  heroImage: string;
  summary: string;
  story: string;
  location: string;
  year: string;
  category: string;
  highlights?: string[];
  partners?: string[];
};

export const galleries: GalleryEntry[] = [
  {
    title: "Transatlantic Dialogues",
    slug: "transatlantic-dialogues",
    heroImage: "/images/galleries/dialogues.svg",
    summary:
      "Artist-led salons and policy roundtables bridging EU and U.S. cultural institutions.",
    story:
      "PrismART engineered a program that paired museum directors with diplomatic envoys to co-design public forums. The initiative produced six cross-border commissions and a shared research bank.",
    location: "Brussels ↔ New York",
    year: "2024",
    category: "Diplomacy",
    highlights: [
      "Six cross-border commissions",
      "Shared research repository for EU/US museums",
      "Artist salons moderated by cultural diplomats",
    ],
    partners: ["EU Cultural Council", "Brooklyn Museum", "UN Delegates"],
  },
  {
    title: "Light Atlas Exhibition",
    slug: "light-atlas-exhibition",
    heroImage: "/images/galleries/light-atlas.svg",
    summary:
      "Narrative-driven exhibition amplifying diaspora voices across Vienna and Tokyo.",
    story:
      "We curated 18 artists working in glass, textile, and digital media to trace stories of migration. The exhibition traveled with bilingual programming and produced a companion publication.",
    location: "Vienna • Tokyo",
    year: "2023",
    category: "Curatorial",
    highlights: [
      "18 artists across three continents",
      "Bilingual programming and publication",
      "Traveling scenography adaptable to each venue",
    ],
    partners: ["Austrian Cultural Forum", "Mori Art Museum"],
  },
  {
    title: "Creative Diplomacy Lab",
    slug: "creative-diplomacy-lab",
    heroImage: "/images/galleries/diplomacy-lab.svg",
    summary:
      "Advisory engagement for foundations activating art as soft power in the Indo-Pacific.",
    story:
      "PrismART designed a residency and policy lab that connected Southeast Asian artists with international negotiators, resulting in new frameworks for cultural exchange.",
    location: "Singapore",
    year: "2022",
    category: "Strategy",
    highlights: [
      "Residency + policy lab hybrid",
      "Framework adopted by two regional foundations",
      "Toolkit for creative diplomacy",
    ],
    partners: ["Indo-Pacific Arts Fund", "ASEAN Cultural Office"],
  },
];

