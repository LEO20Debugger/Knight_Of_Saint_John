export interface HeroSlide {
  src: string;
  alt: string;
  objectPosition: string;
  label: string;
  ariaLabel: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/slide-1-ceremony.jpg",
    alt: "Knights of St. John International officers in ceremonial dress uniform holding the Order's Ritual book",
    objectPosition: "center 35%",
    label: "Ceremonial Tradition · Dress Regalia & Ritual",
    ariaLabel: "Slide 1: Ceremonial Tradition",
  },
  {
    src: "/images/slide-3-heritage.jpg",
    alt: "Stained-glass church window depicting the Knights of St. John Maltese Cross and crossed swords emblem",
    objectPosition: "center 42%",
    label: "Catholic Heritage · Knights of St. John Stained Glass",
    ariaLabel: "Slide 2: Catholic Heritage",
  },
];

export const MARQUEE_VALUES = [
  "Faith",
  "Charity",
  "Unity",
  "Discipline",
  "Service",
  "Integrity",
] as const;

export const SHARED_PILLARS = [
  {
    num: "01",
    icon: "faith" as const,
    title: "Faith",
    description:
      "Encouraging spiritual growth, prayer, worship, and commitment to Catholic life.",
  },
  {
    num: "02",
    icon: "charity" as const,
    title: "Charity",
    description:
      "Supporting people in need through compassionate outreach and practical service.",
  },
  {
    num: "03",
    icon: "unity" as const,
    title: "Unity",
    description:
      "Building fellowship, mutual respect, and collaboration between members and the wider community.",
  },
  {
    num: "04",
    icon: "service" as const,
    title: "Service",
    description:
      "Contributing positively to the Church, families, and society through responsible action.",
  },
];

export const HOME_ACTIVITIES = [
  {
    num: "01",
    href: "/activities#worship",
    title: "Spiritual Growth & Worship",
    description:
      "Holy Mass, prayer, retreats and spiritual formation that deepen Catholic faith.",
  },
  {
    num: "02",
    href: "/activities#charity",
    title: "Charity & Outreach",
    description:
      "Support for vulnerable individuals, families in need and community causes.",
  },
  {
    num: "03",
    href: "/activities#ceremonial",
    title: "Church & Ceremonial Service",
    description:
      "Approved celebrations, processions and ceremonial duties in the Order's tradition.",
  },
  {
    num: "04",
    href: "/activities#fellowship",
    title: "Brotherhood & Fellowship",
    description:
      "Friendship, encouragement and celebrating milestones together.",
  },
  {
    num: "05",
    href: "/faith-family",
    title: "Family & Community",
    description:
      "Programmes that nurture Christian values and strengthen relationships.",
  },
];

export const HOME_NEWS_ITEMS = [
  {
    mediaTone: "red" as const,
    imageSrc: "/images/news-mass-thanksgiving.jpg",
    imageAlt:
      "Catholic church sanctuary prepared for Thanksgiving Mass with brass processional cross, altar candles, crimson-and-gold frontal, and white lilies",
    unitBadgeClass: "unit-badge--1016",
    unitLabel: "Commandery 1016",
    title: "Upcoming public Mass & thanksgiving",
    description:
      "Placeholder for an approved event — title, date, short introduction and unit attribution.",
  },
  {
    mediaTone: "default" as const,
    imageSrc: "/images/news-outreach.jpg",
    imageAlt:
      "Parish volunteers in Lagos sharing care hampers and food provisions with community members in a sunlit church courtyard",
    unitBadgeClass: "unit-badge--881",
    unitLabel: "Laux 881",
    title: "Community outreach report",
    description:
      "Placeholder for a report and photographs from an approved charitable initiative.",
  },
  {
    mediaTone: "gold" as const,
    imageSrc: "/images/news-formation.jpg",
    imageAlt:
      "Open Catholic Holy Bible, wooden-and-gold rosary with crucifix, and lit votive candle inside a sunlit chapel",
    unitBadgeClass: "unit-badge--joint",
    unitLabel: "Joint Activity",
    title: "Faith & formation reflection",
    description:
      "Placeholder for a spiritual reflection or formation activity shared by both units.",
  },
];
