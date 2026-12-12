// Site configuration (config layer — only place to touch when re-skinning).
export const SITE = {
  name: "Build an AI Wiki",
  shortName: "BAI Wiki",
  domain: "www.buildanaiwiki.online",
  url: "https://www.buildanaiwiki.online",
  tagline: "Codes, Parts, Systems & Tools",
  description:
    "Independent Build an AI (Roblox) wiki: working codes, every GPU and part with prices and compute, the garage-to-data-hall guide, power and heat systems, and free build calculators.",
  locale: "en_US",
  // GA4 measurement ID — placeholder until the owner supplies the real ID.
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  game: {
    name: "Build an AI",
    developer: "dog go brrrrr",
    robloxUrl: "https://www.roblox.com/games/125668991074299/Build-an-AI",
    groupUrl: "",
    discordUrl: "",
    released: "November 14, 2026",
    currentUpdate: "Out in the Desert",
    placeId: 125668991074299,
    universeId: 10776505075,
  },
  // Live from Roblox Games API. Client hydrates at runtime — never freeze a CCU snapshot (APL lesson).
  stats: {
    playing: "37,000+",
    visits: "8.6M+",
    favorites: "38,000+",
    likeRatio: "87%",
  },
  lastDataCheck: "December 12, 2026",
};

export type NavItem = { href: string; label: string };
export type NavGroup = { title: string; items: NavItem[] };

export const NAV_GROUPS: NavGroup[] = [
  {
    title: "Tools",
    items: [
      { href: "/build-calculator", label: "Build Calculator" },
      { href: "/power-planner", label: "Power Planner" },
    ],
  },
  {
    title: "Database",
    items: [
      { href: "/parts", label: "All Parts" },
      { href: "/properties", label: "Properties" },
      { href: "/gamepasses", label: "Game Passes" },
    ],
  },
  {
    title: "Progression",
    items: [
      { href: "/beginner-guide", label: "Beginner Guide" },
      { href: "/guide", label: "Systems Guide" },
      { href: "/updates", label: "Updates" },
    ],
  },
  {
    title: "Community",
    items: [
      { href: "/codes", label: "Codes" },
      { href: "/which-game", label: "Which Build an AI?" },
      { href: "/about", label: "About" },
    ],
  },
];

export const POPULAR_PAGES: NavItem[] = [
  { href: "/codes", label: "Codes" },
  { href: "/parts", label: "All Parts" },
  { href: "/beginner-guide", label: "Beginner Guide" },
  { href: "/which-game", label: "Which Game?" },
  { href: "/build-calculator", label: "Build Calculator" },
  { href: "/properties", label: "Properties" },
];

export const TOOL_PAGES = [
  {
    href: "/build-calculator",
    title: "Build Calculator",
    desc: "Add the parts you plan to fit and see total compute, watts and test-time tier before you spend a single dollar.",
    tag: "Build math",
  },
  {
    href: "/power-planner",
    title: "Power Planner",
    desc: "Plan circuits against the breaker limit and find out whether your next tower trips the panel or runs cool.",
    tag: "Circuit check",
  },
];
