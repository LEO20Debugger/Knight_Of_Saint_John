export interface NavChild {
  label: string;
  href: string;
  note: string;
  divider?: boolean;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavChild[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    children: [
      { label: "About Us", href: "/about", note: "Our two units and shared purpose" },
      { label: "The Order", href: "/the-order", note: "Knights of St. John International" },
      { label: "Mission & Values", href: "/mission-values", note: "What guides our service" },
    ],
  },
  {
    label: "Members",
    children: [
      {
        label: "Member Login",
        href: "/login",
        note: "Sign in to the members area",
      },
      {
        label: "Commandery 1016",
        href: "/commandery-1016",
        note: "Magodo, Lagos",
        divider: true,
      },
      { label: "Laux 881", href: "/laux-881", note: "Profile & pathway" },
    ],
  },
  {
    label: "Activities",
    children: [
      { label: "Activities", href: "/activities", note: "Faith, charity and service" },
      { label: "Faith & Family", href: "/faith-family", note: "Stronger families & communities" },
    ],
  },
  {
    label: "News & Events",
    children: [
      { label: "News & Events", href: "/news-events", note: "Announcements and dates" },
      { label: "Gallery", href: "/gallery", note: "Approved photographs" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Explore",
    links: [
      { label: "About Us", href: "/about" },
      { label: "The Order", href: "/the-order" },
      { label: "Mission & Values", href: "/mission-values" },
      { label: "Activities", href: "/activities" },
      { label: "Faith & Family", href: "/faith-family" },
    ],
  },
  {
    heading: "Our Units",
    links: [
      { label: "Commandery 1016", href: "/commandery-1016" },
      { label: "Laux 881", href: "/laux-881" },
      { label: "News & Events", href: "/news-events" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Join / Express Interest", href: "/join" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Notice", href: "/privacy" },
    ],
  },
] as const;
