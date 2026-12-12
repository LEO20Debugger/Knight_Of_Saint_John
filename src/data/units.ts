export type UnitKey = "1016" | "881";

export interface UnitProfile {
  key: UnitKey;
  eyebrow: string;
  titlePrefix: string;
  titleEmphasis: string;
  emblemSrc: string;
  emblemAlt: string;
  heroRed?: boolean;
  heroLead: string;
  whoWeAreHeading: string;
  whoWeAreBody: string;
  confirmNoteTitle: string;
  confirmNoteText: string;
  mediaTone: "red" | "default";
  badgeClass: string;
  badgeLabel: string;
  historyBody: string;
  historyNote: string;
  contactHeading: string;
  locationText: string;
  locationPending?: boolean;
  recentHeading: string;
  recentStories: {
    placeholder: string;
    title: string;
    description: string;
  }[];
  ctaHeading: string;
  joinHref: string;
}

export const UNIT_PROFILES: Record<UnitKey, UnitProfile> = {
  "1016": {
    key: "1016",
    eyebrow: "Commandery 1016",
    titlePrefix: "Commandery",
    titleEmphasis: "1016",
    emblemSrc: "/images/logo.webp",
    emblemAlt: "Knights of St. John International emblem",
    heroRed: true,
    heroLead:
      "Knights of St. John International, Commandery 1016 — based in Magodo, Lagos, Nigeria.",
    whoWeAreHeading: "Faith, charity, brotherhood and service.",
    whoWeAreBody:
      "Commandery 1016 seeks to nurture a community of Catholic men who grow in faith, practise charity, strengthen brotherhood, and serve the Church and society with integrity and discipline.",
    confirmNoteTitle: "To confirm before launch:",
    confirmNoteText:
      "official title, jurisdiction, history, leadership, public meeting details and contacts.",
    mediaTone: "red",
    badgeClass: "unit-badge--1016",
    badgeLabel: "Commandery 1016",
    historyBody:
      "Approved history of Commandery 1016 — founding, milestones and its place within Knights of St. John International.",
    historyNote: "official history approved by Commandery 1016.",
    contactHeading: "Connect with Commandery 1016.",
    locationText: "Magodo, Lagos, Nigeria",
    recentHeading: "Recent from Commandery 1016",
    recentStories: [
      {
        placeholder: "Outreach photograph",
        title: "Outreach story placeholder",
        description: "Approved outreach item attributed to Commandery 1016.",
      },
      {
        placeholder: "Worship photograph",
        title: "Worship story placeholder",
        description: "Approved worship item attributed to Commandery 1016.",
      },
      {
        placeholder: "Fellowship photograph",
        title: "Fellowship story placeholder",
        description: "Approved fellowship item attributed to Commandery 1016.",
      },
    ],
    ctaHeading: "Interested in Commandery 1016?",
    joinHref: "/join?unit=1016",
  },
  "881": {
    key: "881",
    eyebrow: "Laux 881",
    titlePrefix: "Laux",
    titleEmphasis: "881",
    emblemSrc: "/images/laux-logo.webp",
    emblemAlt: "Ladies' Auxiliary Knights of St. John International (Laux 881) emblem",
    heroRed: false,
    heroLead:
      "A distinct unit working alongside Commandery 1016 within the wider Knights of St. John International community.",
    whoWeAreHeading: "A distinct unit with its own pathway.",
    whoWeAreBody:
      "Laux 881 is represented on this joint website as a distinct unit. This page introduces the unit, explains its mission and activities using officially approved wording, and provides its own contact and expression-of-interest pathway.",
    confirmNoteTitle: "To confirm before launch:",
    confirmNoteText:
      "the official expanded name and styling of “Laux 881”, its jurisdiction, history, leadership, eligibility requirements and relationship to Commandery 1016.",
    mediaTone: "default",
    badgeClass: "unit-badge--881",
    badgeLabel: "Laux 881",
    historyBody:
      "Approved history of Laux 881 — founding, milestones and its place within Knights of St. John International.",
    historyNote: "official history approved by Laux 881.",
    contactHeading: "Connect with Laux 881.",
    locationText: "To be confirmed",
    locationPending: true,
    recentHeading: "Recent from Laux 881",
    recentStories: [
      {
        placeholder: "Outreach photograph",
        title: "Outreach story placeholder",
        description: "Approved outreach item attributed to Laux 881.",
      },
      {
        placeholder: "Worship photograph",
        title: "Worship story placeholder",
        description: "Approved worship item attributed to Laux 881.",
      },
      {
        placeholder: "Fellowship photograph",
        title: "Fellowship story placeholder",
        description: "Approved fellowship item attributed to Laux 881.",
      },
    ],
    ctaHeading: "Interested in Laux 881?",
    joinHref: "/join?unit=881",
  },
};

export const OFFICER_PLACEHOLDERS = [
  { name: "Name to be confirmed", office: "Office / title" },
  { name: "Name to be confirmed", office: "Office / title" },
  { name: "Name to be confirmed", office: "Office / title" },
  { name: "Name to be confirmed", office: "Office / title" },
];
