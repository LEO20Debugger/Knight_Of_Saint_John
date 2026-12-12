export type UnitFilterValue = "all" | "1016" | "881" | "joint";

export const UNIT_FILTER_OPTIONS: { value: UnitFilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "1016", label: "Commandery 1016" },
  { value: "881", label: "Laux 881" },
  { value: "joint", label: "Joint Activity" },
];

export const MISSION_VALUES = [
  {
    title: "Faith",
    description:
      "Remaining committed to Catholic beliefs and Christian responsibilities.",
  },
  {
    title: "Charity",
    description:
      "Extending love, compassion, and practical assistance to people in need.",
  },
  {
    title: "Unity",
    description:
      "Building relationships founded on mutual respect, solidarity, and shared purpose.",
  },
  {
    title: "Discipline",
    description:
      "Upholding the standards, traditions, and responsibilities of the Order.",
  },
  {
    title: "Service",
    description:
      "Giving time, abilities, and resources to the Church and community.",
  },
  {
    title: "Integrity",
    description:
      "Acting honestly, honourably, and responsibly in all areas of life.",
  },
];

export const ACTIVITY_PILLARS = [
  {
    id: "worship",
    num: "01",
    title: "Spiritual Growth & Worship",
    description:
      "Participation in Holy Mass, prayer, retreats, spiritual formation, and other activities that deepen Catholic faith.",
    imageSrc: "/images/welcome-mass.webp",
    imageAlt: "Catholic congregation gathered in prayer during Holy Mass",
    tone: "default" as const,
    mediaOrder: 0,
  },
  {
    id: "charity",
    num: "02",
    title: "Charity & Community Outreach",
    description:
      "Support for vulnerable individuals, families in need, and community causes through donations, outreach, and voluntary service.",
    imageSrc: "/images/news-outreach.webp",
    imageAlt: "Parish volunteers distributing food hampers and charitable provisions",
    tone: "red" as const,
    mediaOrder: 1,
  },
  {
    id: "ceremonial",
    num: "03",
    title: "Church & Ceremonial Service",
    description:
      "Participation in approved Church celebrations, public functions, processions, and ceremonial duties in accordance with the Order’s traditions and Church direction.",
    imageSrc: "/images/slide-1-ceremony.webp",
    imageAlt: "Knights of St. John International officers in ceremonial regalia with Ritual book",
    tone: "gold" as const,
    mediaOrder: 0,
  },
  {
    id: "fellowship",
    num: "04",
    title: "Brotherhood & Fellowship",
    description:
      "Opportunities for members to strengthen friendships, encourage one another, celebrate milestones, and build a supportive community.",
    imageSrc: "/images/news-mass-thanksgiving.webp",
    imageAlt: "Catholic sanctuary prepared for solemn Thanksgiving Mass with processional cross and white lilies",
    tone: "default" as const,
    mediaOrder: 1,
  },
  {
    id: "family",
    num: "05",
    title: "Family & Community Initiatives",
    description:
      "Appropriate faith, family, and community programmes that nurture Christian values and strengthen relationships.",
    imageSrc: "/images/news-formation.webp",
    imageAlt: "Open Holy Bible, rosary, and glowing candle in a quiet Catholic chapel",
    tone: "red" as const,
    mediaOrder: 0,
  },
];

export interface ActivityCardItem {
  id: string;
  unit: Exclude<UnitFilterValue, "all">;
  unitLabel: string;
  badgeClass: string;
  mediaTone: "red" | "default" | "gold";
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
}

export const RECENT_ACTIVITIES: ActivityCardItem[] = [
  {
    id: "act-1",
    unit: "1016",
    unitLabel: "Commandery 1016",
    badgeClass: "unit-badge--1016",
    mediaTone: "red",
    imageSrc: "/images/news-outreach.webp",
    imageAlt: "Parish charity outreach and food hampers",
    title: "Charity drive",
    description: "Placeholder — replace with an approved activity report.",
  },
  {
    id: "act-2",
    unit: "881",
    unitLabel: "Laux 881",
    badgeClass: "unit-badge--881",
    mediaTone: "default",
    imageSrc: "/images/news-formation.webp",
    imageAlt: "Open Holy Bible and rosary for parish retreat",
    title: "Parish retreat",
    description: "Placeholder — replace with an approved activity report.",
  },
  {
    id: "act-3",
    unit: "joint",
    unitLabel: "Joint Activity",
    badgeClass: "unit-badge--joint",
    mediaTone: "gold",
    imageSrc: "/images/slide-1-ceremony.webp",
    imageAlt: "Knights of St. John International ceremonial uniform",
    title: "Feast day procession",
    description: "Placeholder — replace with an approved activity report.",
  },
  {
    id: "act-4",
    unit: "1016",
    unitLabel: "Commandery 1016",
    badgeClass: "unit-badge--1016",
    mediaTone: "red",
    imageSrc: "/images/news-mass-thanksgiving.webp",
    imageAlt: "Sanctuary altar and brass processional cross",
    title: "Fellowship evening",
    description: "Placeholder — replace with an approved activity report.",
  },
  {
    id: "act-5",
    unit: "881",
    unitLabel: "Laux 881",
    badgeClass: "unit-badge--881",
    mediaTone: "default",
    imageSrc: "/images/news-outreach.webp",
    imageAlt: "Community charitable outreach in Lagos",
    title: "Community outreach",
    description: "Placeholder — replace with an approved activity report.",
  },
  {
    id: "act-6",
    unit: "joint",
    unitLabel: "Joint Activity",
    badgeClass: "unit-badge--joint",
    mediaTone: "gold",
    imageSrc: "/images/welcome-mass.webp",
    imageAlt: "Worshippers gathered at Holy Mass",
    title: "Family formation day",
    description: "Placeholder — replace with an approved activity report.",
  },
];

export const FAITH_FAMILY_PROGRAMMES = [
  {
    badgeClass: "unit-badge--joint",
    badgeLabel: "Joint Activity",
    title: "Family Faith Project",
    description: "Description in wording approved by the organizing unit.",
  },
  {
    badgeClass: "unit-badge--1016",
    badgeLabel: "Commandery 1016",
    title: "Faith formation",
    description: "Description in wording approved by the organizing unit.",
  },
  {
    badgeClass: "unit-badge--881",
    badgeLabel: "Laux 881",
    title: "Community programme",
    description: "Description in wording approved by the organizing unit.",
  },
];

export const UPCOMING_EVENTS = [
  {
    title: "Public Mass",
    badgeClass: "unit-badge--1016",
    badgeLabel: "Commandery 1016",
    note: "Date, time and venue to be published once approved.",
  },
  {
    title: "Retreat",
    badgeClass: "unit-badge--881",
    badgeLabel: "Laux 881",
    note: "Date, time and venue to be published once approved.",
  },
  {
    title: "Charitable activity",
    badgeClass: "unit-badge--joint",
    badgeLabel: "Joint Activity",
    note: "Date, time and venue to be published once approved.",
  },
];

export interface NewsArticleItem {
  id: string;
  unit: Exclude<UnitFilterValue, "all">;
  unitLabel: string;
  badgeClass: string;
  mediaTone: "red" | "default" | "gold";
  imageSrc: string;
  imageAlt: string;
  category: string;
  title: string;
  description: string;
}

export const NEWS_STORIES: NewsArticleItem[] = [
  {
    id: "news-1",
    unit: "1016",
    unitLabel: "Commandery 1016",
    badgeClass: "unit-badge--1016",
    mediaTone: "red",
    imageSrc: "/images/slide-1-ceremony.webp",
    imageAlt: "Knights of St. John International officers in ceremonial regalia",
    category: "News & Announcements",
    title: "Official update",
    description:
      "Title, date, brief introduction, unit attribution and photographs where appropriate.",
  },
  {
    id: "news-2",
    unit: "881",
    unitLabel: "Laux 881",
    badgeClass: "unit-badge--881",
    mediaTone: "default",
    imageSrc: "/images/news-mass-thanksgiving.webp",
    imageAlt: "Catholic sanctuary altar prepared for public Mass",
    category: "Upcoming Events",
    title: "Public Mass",
    description:
      "Title, date, brief introduction, unit attribution and photographs where appropriate.",
  },
  {
    id: "news-3",
    unit: "joint",
    unitLabel: "Joint Activity",
    badgeClass: "unit-badge--joint",
    mediaTone: "gold",
    imageSrc: "/images/news-outreach.webp",
    imageAlt: "Parish volunteers sharing charity hampers in Lagos",
    category: "Community Outreach",
    title: "Outreach report",
    description:
      "Title, date, brief introduction, unit attribution and photographs where appropriate.",
  },
  {
    id: "news-4",
    unit: "joint",
    unitLabel: "Joint Activity",
    badgeClass: "unit-badge--joint",
    mediaTone: "gold",
    imageSrc: "/images/news-formation.webp",
    imageAlt: "Open Holy Bible, rosary, and glowing candle in chapel",
    category: "Faith & Formation",
    title: "Reflection",
    description:
      "Title, date, brief introduction, unit attribution and photographs where appropriate.",
  },
  {
    id: "news-5",
    unit: "1016",
    unitLabel: "Commandery 1016",
    badgeClass: "unit-badge--1016",
    mediaTone: "red",
    imageSrc: "/images/welcome-mass.webp",
    imageAlt: "Worshippers at Holy Mass in a sunlit Catholic sanctuary",
    category: "Member Achievements",
    title: "Milestone celebration",
    description:
      "Title, date, brief introduction, unit attribution and photographs where appropriate.",
  },
  {
    id: "news-6",
    unit: "881",
    unitLabel: "Laux 881",
    badgeClass: "unit-badge--881",
    mediaTone: "default",
    imageSrc: "/images/slide-3-heritage.webp",
    imageAlt: "Knights of St. John stained-glass church window",
    category: "Upcoming Events",
    title: "Retreat",
    description:
      "Title, date, brief introduction, unit attribution and photographs where appropriate.",
  },
];

export interface GalleryItem {
  id: string;
  unit: Exclude<UnitFilterValue, "all">;
  unitLabel: string;
  badgeClass: string;
  mediaTone: "red" | "default" | "gold";
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "gal-1", unit: "1016", unitLabel: "Commandery 1016", badgeClass: "unit-badge--1016", mediaTone: "red", caption: "Caption" },
  { id: "gal-2", unit: "881", unitLabel: "Laux 881", badgeClass: "unit-badge--881", mediaTone: "default", caption: "Caption" },
  { id: "gal-3", unit: "joint", unitLabel: "Joint Activity", badgeClass: "unit-badge--joint", mediaTone: "gold", caption: "Caption" },
  { id: "gal-4", unit: "1016", unitLabel: "Commandery 1016", badgeClass: "unit-badge--1016", mediaTone: "red", caption: "Caption" },
  { id: "gal-5", unit: "joint", unitLabel: "Joint Activity", badgeClass: "unit-badge--joint", mediaTone: "gold", caption: "Caption" },
  { id: "gal-6", unit: "881", unitLabel: "Laux 881", badgeClass: "unit-badge--881", mediaTone: "default", caption: "Caption" },
  { id: "gal-7", unit: "1016", unitLabel: "Commandery 1016", badgeClass: "unit-badge--1016", mediaTone: "red", caption: "Caption" },
  { id: "gal-8", unit: "881", unitLabel: "Laux 881", badgeClass: "unit-badge--881", mediaTone: "default", caption: "Caption" },
  { id: "gal-9", unit: "joint", unitLabel: "Joint Activity", badgeClass: "unit-badge--joint", mediaTone: "gold", caption: "Caption" },
];

export const JOIN_STEPS = [
  {
    title: "Acknowledgement",
    description: "You receive confirmation that your enquiry has been received.",
  },
  {
    title: "Routing",
    description:
      "Your enquiry is directed to the authorized representative of the selected unit.",
  },
  {
    title: "Introduction",
    description:
      "The representative explains the unit, its traditions, criteria, responsibilities and expectations.",
  },
  {
    title: "Next steps",
    description:
      "If you wish to proceed, the unit explains its official application and admission process.",
  },
];

export const JOIN_FAQS = [
  {
    question: "Does submitting an expression of interest make me a member?",
    answer:
      "No. It is an initial enquiry only. Admission is subject to the requirements and approval process of the relevant unit and the Order.",
  },
  {
    question: "Which unit should I choose?",
    answer:
      "Choose the unit you already know or wish to contact. If unsure, select “Please guide me” and request assistance.",
  },
  {
    question: "Are the eligibility requirements the same for both units?",
    answer:
      "Do not assume they are identical. Each unit confirms and publishes its own approved eligibility criteria and admission process.",
  },
  {
    question: "Do I need to know an existing member?",
    answer:
      "If an existing member introduced you, you may mention that in your enquiry. If not, contact the relevant unit to ask how to proceed.",
  },
  {
    question: "How much does membership cost?",
    answer:
      "The relevant unit will explain applicable fees through its authorized process.",
  },
  {
    question: "How long does admission take?",
    answer:
      "Timing depends on the relevant unit’s process, documentation, formation, and approvals. The unit will advise on current timelines.",
  },
];

export const CONTACT_CARDS = [
  {
    badgeClass: "unit-badge--1016",
    badgeLabel: "Commandery 1016",
    emblemSrc: "/images/logo.webp",
    emblemAlt: "Knights of St. John International emblem",
    title: "Commandery 1016",
    email: "Verified official email — TBC",
    phone: "Approved number — TBC",
    address: "Magodo, Lagos, Nigeria",
    addressPending: false,
  },
  {
    badgeClass: "unit-badge--881",
    badgeLabel: "Laux 881",
    emblemSrc: "/images/laux-logo.webp",
    emblemAlt: "Laux 881 Ladies' Auxiliary emblem",
    title: "Laux 881",
    email: "Verified official email — TBC",
    phone: "Approved number — TBC",
    address: "Location — TBC",
    addressPending: true,
  },
  {
    badgeClass: "unit-badge--joint",
    badgeLabel: "Joint website",
    emblemSrc: "",
    emblemAlt: "",
    title: "General enquiries",
    email: "Verified official email — TBC",
    phone: "Approved number — TBC",
    address: "Monitored by authorized administrators",
    addressPending: false,
  },
];
