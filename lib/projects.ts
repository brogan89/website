export type Status = "live" | "building" | "archive";
export type ArtKind = "sgr" | "engine" | "dolphin" | "harness" | "soundcloud";

export type Project = {
  id: ArtKind;
  index: string;
  title: string;
  kicker: string;
  status: Status;
  description: string;
  tags: string[];
  link: string;
  cta: string;
  /** Accent colour used for the panel's glow, border trace and status pill. */
  accent: string;
};

// Icon-only social buttons shown in the header. Leave url as "" to hide one.
export const SOCIALS: { platform: SocialPlatform; url: string }[] = [
  { platform: "github", url: "https://github.com/brogan89" },
  { platform: "instagram", url: "https://www.instagram.com/brogan.king/" },
  { platform: "youtube", url: "https://www.youtube.com/@mainframegamez" },
  { platform: "linkedin", url: "https://www.linkedin.com/in/brogan-king-6a985a215/" },
];

export type SocialPlatform = "github" | "twitter" | "instagram" | "youtube" | "linkedin" | "email";

// Rendered top to bottom in this order.
export const PROJECTS: Project[] = [
  {
    id: "sgr",
    index: "01",
    title: "Speed Golf Royale",
    kicker: "multiplayer game // mainframe games",
    status: "building",
    description:
      "Golf is a race. Tee off with a lobby of rivals at once, whack the ball, sprint after it and hole out first. Scored on shots taken and how fast you reach the flag — chaotic, fast-paced scramble golf.",
    tags: ["game", "godot", "multiplayer", "steam"],
    link: "https://speedgolfroyale.com/",
    cta: "play the demo",
    accent: "#3cff8f",
  },
  {
    id: "engine",
    index: "02",
    title: "Mainframe Engine",
    kicker: "game engine // open source",
    status: "live",
    description:
      "A C# game engine on Vulkan and .NET 11. HDR/PBR renderer with full post-processing, a Godot-style node tree, Jitter2 and Box2D physics, animation, navigation, audio, game UI and server-authoritative multiplayer. Your game is a plain .NET program with the engine inside it.",
    tags: ["c#", ".net 11", "vulkan", "mit"],
    link: "https://engine.mainframe.games/",
    cta: "explore the engine",
    accent: "#38bdf8",
  },
  {
    id: "harness",
    index: "03",
    title: "Mainframe Harness",
    kicker: "ai workflow // desktop app",
    status: "building",
    description:
      "My AI workflow in one window. Claude Code sessions (typed or dictated) per project and worktree, a full Git GUI with branch graph, hunk staging, PRs and CI, plus docs, just recipes and a terminal. Built on Mainframe Engine.",
    tags: ["c#", "claude code", "git", "mainframe engine"],
    link: "https://github.com/Mainframe-Games/mainframe-harness",
    cta: "view on github",
    accent: "#a78bfa",
  },
];

// "Music" at the bottom of the home page: hobbies outside game dev.
export const HOBBIES: Project[] = [
  {
    id: "dolphin",
    index: "01",
    title: "Dolphin Drive",
    kicker: "rock band // hamilton, nz",
    status: "live",
    description: "Loud guitars, big choruses. A rock band from Hamilton, New Zealand — catch us live or spin the latest tracks.",
    tags: ["band", "music", "live"],
    link: "https://dolphindrive.band/",
    cta: "hear the band",
    accent: "#2ee6c8",
  },
  {
    id: "soundcloud",
    index: "02",
    title: "Collecting Dust",
    kicker: "past compositions // soundcloud",
    status: "archive",
    description:
      "Before game dev, I composed. 30-odd tracks from those years, many written around game ideas, including my Master of Arts (Music) project.",
    tags: ["composition", "music", "soundcloud"],
    link: "https://soundcloud.com/collectingdust",
    cta: "listen on soundcloud",
    accent: "#ff5500",
  },
];

export type PastProject = {
  id: string;
  title: string;
  studio: string;
  years: string;
  role: string;
  description: string;
  tags: string[];
  link: string;
  cta: string;
  accent: string;
  /** YouTube video id, embedded as the card's media. BRUTAL has none: it shows its logo and screenshots instead. */
  youtube?: string;
};

// "Past projects" on the home page: shipped work from previous roles, top to bottom.
export const PAST_PROJECTS: PastProject[] = [
  {
    id: "brutal",
    title: "BRUTAL",
    studio: "RocketWerkz",
    years: "2024–2026",
    role: "Senior Technical Producer",
    description:
      "A C# game framework built from the ground up and now open source. It powers Kitten Space Agency and is the foundation of Ludeon Studios' Waylith engine, which moved RimWorld off Unity.",
    tags: ["c#", "framework", "open source"],
    link: "https://ahwoo.com/brutal",
    cta: "explore brutal",
    accent: "#faa823",
  },
  {
    id: "stationeers",
    title: "Stationeers",
    studio: "RocketWerkz",
    years: "2021–2022",
    role: "Senior Unity Programmer",
    description:
      "A deep space-station construction and survival sim with 6,000+ Very Positive Steam reviews. Shipped regular updates to a live game with a large, vocal community.",
    tags: ["unity", "steam", "live game"],
    link: "https://store.steampowered.com/app/544550/Stationeers",
    cta: "view on steam",
    accent: "#ff4dd8",
    youtube: "Z6EEEshHebc",
  },
  {
    id: "mrl",
    title: "Monster Racing League",
    studio: "Flightless",
    years: "2022–2024",
    role: "Senior Unity Developer",
    description:
      "A cross-platform multiplayer combat racer, launched into Steam Early Access in March 2023 to Very Positive reviews. Developed and supported it through its Early Access updates.",
    tags: ["unity", "multiplayer", "steam"],
    link: "https://youtu.be/Jfk9EDTuC4s",
    cta: "watch on youtube",
    accent: "#8b6bff",
    youtube: "Jfk9EDTuC4s",
  },
  {
    id: "blackout-rugby",
    title: "Blackout Rugby",
    studio: "Blackout Games",
    years: "2016–2021",
    role: "Unity Developer",
    description:
      "A free-to-play online multiplayer rugby management game. Nearly five years building it, through its Steam Early Access launch in December 2019 and on as a live service.",
    tags: ["unity", "free-to-play", "online"],
    link: "https://store.steampowered.com/app/1157960/Blackout_Rugby_Manager",
    cta: "view on steam",
    accent: "#f5f05a",
    youtube: "xCRNvoCeXyk",
  },
];

export type OpenSourceRepo = { name: string; description: string; stars: number; tags: string[]; url: string; accent: string };

// "Open source" on the home page: public Unity tools on GitHub.
// shortcut: star counts are a snapshot (Dec 2026), not fetched live; bump them by hand now and then.
export const OPEN_SOURCE: OpenSourceRepo[] = [
  {
    name: "MinMaxSlider",
    description: "A min-max range slider UI component for Unity.",
    stars: 86,
    tags: ["unity", "c#", "ui"],
    url: "https://github.com/brogan89/MinMaxSlider",
    accent: "#22e0d6",
  },
  {
    name: "Golf-Mechanics",
    description: "Golf mechanics built on Unity physics.",
    stars: 38,
    tags: ["unity", "c#", "physics"],
    url: "https://github.com/brogan89/Golf-Mechanics",
    accent: "#3cff8f",
  },
  {
    name: "ScreenSwipe",
    description: "A ScrollRect that snaps pages to the screen size. Shipped in production in Blackout Rugby Manager.",
    stars: 28,
    tags: ["unity", "c#", "ui"],
    url: "https://github.com/brogan89/ScreenSwipe",
    accent: "#f5f05a",
  },
];
