export type Stat = {
  label: string;
  value: string;
};

export type ProjectHighlight = {
  title: string;
  summary: string;
  location: string;
  year: string;
};

export type ServicePillar = {
  title: string;
  description: string;
  icon: "strategy" | "curation" | "brokerage";
};

export type Testimonial = {
  quote: string;
  author: string;
};

export type EngagementTrack = {
  title: string;
  summary: string;
  audience: string;
  ctaLabel: string;
  href: string;
};

export type PressMention = {
  outlet: string;
  quote: string;
};

export const heroContent = {
  eyebrow: "Strategic Art Consulting",
  title: "Light refracted becomes direction.",
  description:
    "PrismART Strategies is a transatlantic consulting and curatorial practice activating art, diplomacy, and market intelligence across Europe, Japan, and the United States.",
  stats: [
    { label: "Years across diplomacy & culture", value: "10+" },
    { label: "Programs curated internationally", value: "60+" },
    { label: "Geographies activated", value: "EU • US • Japan" },
  ] satisfies Stat[],
  capabilities: [
    "Transatlantic market entry & artist positioning",
    "Narrative-led curation & experiential design",
    "Cultural diplomacy, policy, and cross-border brokerage",
  ],
};

export const servicePillars: ServicePillar[] = [
  {
    title: "Strategic Advisory",
    description:
      "Tailored growth, visibility, and positioning strategies for artists, galleries, and cultural institutions navigating the global art ecosystem.",
    icon: "strategy",
  },
  {
    title: "Curatorial Development",
    description:
      "Exhibition design, narrative weaving, and program architecture that amplify artistic voices and create deep audience engagement.",
    icon: "curation",
  },
  {
    title: "Cultural Brokerage",
    description:
      "Cross-border matchmaking, diplomacy framing, and partnership cultivation across institutions, funders, and communities.",
    icon: "brokerage",
  },
];

export const projectHighlights: ProjectHighlight[] = [
  {
    title: "Transatlantic Dialogues",
    summary:
      "Curated program connecting EU and U.S. institutions through artist-led salons and policy roundtables.",
    location: "Brussels • New York",
    year: "2024",
  },
  {
    title: "Light Atlas Exhibition",
    summary:
      "Narrative-driven exhibition amplifying diaspora voices across Vienna, Tokyo, and Los Angeles.",
    location: "Vienna • Tokyo",
    year: "2023",
  },
  {
    title: "Creative Diplomacy Lab",
    summary:
      "Advisory engagement for foundations activating art as soft power across Indo-Pacific alliances.",
    location: "Washington D.C.",
    year: "2022",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "PrismART reframed our museum’s strategy with rare sensitivity and rigor. They bridge diplomacy and creativity seamlessly.",
    author: "Senior Curator, Austrian Cultural Forum",
  },
];

export const engagementTracks: EngagementTrack[] = [
  {
    title: "Institutions & Museums",
    summary:
      "Strategy, program development, and cultural diplomacy framing for museums, embassies, and cultural bodies.",
    audience: "Program directors • Cultural attachés",
    ctaLabel: "Start a brief",
    href: "/contact",
  },
  {
    title: "Artists & Studios",
    summary:
      "Career positioning, transatlantic market entry, and curatorial mentorship for artists and studios.",
    audience: "Emerging & established artists",
    ctaLabel: "Request representation",
    href: "/contact",
  },
];

export const pressMentions: PressMention[] = [
  {
    outlet: "ELLE Decor",
    quote: "“PrismART illuminates pathways between art, diplomacy, and design.”",
  },
  {
    outlet: "Art & Culture Review",
    quote:
      "“Aida Balamaci’s team brings diplomatic precision to contemporary cultural strategy.”",
  },
  {
    outlet: "Creative Diplomacy Forum",
    quote: "“A benchmark for transnational art leadership.”",
  },
];

