const COLOR = {
  BLUE: "#60a5fa",
  ORANGE: "#fdba74",
  GREEN: "#86efac",
  RED: "#fca5a5",
  VIOLET: "a78bfa",
  YELLOW: "#facc15",
  PINK: "#f472b6",
  CYAN: "#22d3ee",
};
export const TECH_STACK: { [key: string]: techStack } = {
  REACT: { title: "React", color: COLOR.BLUE },
  NEXTJS: { title: "NextJS", color: COLOR.ORANGE },
  MONGODB: { title: "MongoDB", color: COLOR.GREEN },
  NODEJS: { title: "NodeJS", color: COLOR.RED },
  EXPRESS: { title: "Express", color: COLOR.YELLOW },
  POSTGRESQL: { title: "PostgreSQL", color: COLOR.PINK },
  EXPO: { title: "Expo", color: COLOR.VIOLET },
  REACT_NATIVE: { title: "React Native", color: COLOR.CYAN },
  MYSQL: { title: "MySQL", color: COLOR.PINK },
  PRISMA: { title: "Prisma", color: COLOR.GREEN },
  SHEETS_API: { title: "Sheets API", color: COLOR.BLUE },
  FIREBASE: { title: "Firebase", color: COLOR.GREEN },
  GPT: { title: "GPT", color: COLOR.BLUE },
  PUSHER: { title: "Pusher", color: COLOR.VIOLET },
  REDIS: { title: "Redis", color: COLOR.RED },
  SWIFT: { title: "Swift", color: COLOR.ORANGE },
  SWIFTUI: { title: "SwiftUI", color: COLOR.CYAN },
  ELECTRON: { title: "Electron", color: COLOR.CYAN },
  TYPESCRIPT: { title: "TypeScript", color: COLOR.BLUE },
  AI_SDK: { title: "AI SDK", color: COLOR.PINK },
};

interface techStack {
  title: string;
  color: string;
}

export interface Project {
  title: string;
  description: string;
  techStack: techStack[];
  githubLink?: string;
  deployedLink?: string;
  imageSrc?: string;
  isFeatured: boolean;
  shortDescription: string;
}
export const PROJECTS_DATA: Project[] = [
  {
    title: "Ral",
    shortDescription:
      "Free, open-source Raycast-style launcher for macOS, with on-device dictation, meeting transcription and autocomplete.",
    description:
      "A macOS launcher in the spirit of Raycast: apps, files, calculator, clipboard history, snippets, window management and a window switcher, plus Raycast Store extensions installed unmodified. Hold a shortcut to dictate into any app: Parakeet transcribes on the Neural Engine, a local model cleans up the text, and it types in under a second (measured on my MacBook in Low Power Mode). Also records meetings with speaker labels and does ghost-text autocomplete in other apps, all on device. AI chat and Ask AI run on any OpenAI-compatible endpoint you point it at. MIT licensed, installs with Homebrew.",
    techStack: [TECH_STACK.ELECTRON, TECH_STACK.TYPESCRIPT, TECH_STACK.SWIFT],
    githubLink: "https://github.com/zeus-12/ral",
    isFeatured: false,
    imageSrc:
      "https://3t8svmawgx.ufs.sh/f/l1Rzm4sjmoAfHic4xrhBgktWeJpLXEnqU2dhcOP73fi1Cov6",
  },
  {
    title: "Plan",
    shortDescription:
      "Desktop cockpit for driving coding agents. Comment on any chat, diff or file and send it straight to the live session.",
    description:
      "A desktop app for reviewing and iterating on coding agents without copy-pasting your life away. It reads your local Claude projects and sessions, and lets you select any text in a chat, diff, or file, leave comments on it, and send them all into the live agent session running in an embedded terminal. Also does staged/unstaged diff review down to the hunk level, fuzzy file search, project-wide search, and spins up git worktrees per repo. Drives the terminal CLI rather than an SDK, so it can support any harness.",
    techStack: [TECH_STACK.ELECTRON, TECH_STACK.REACT, TECH_STACK.TYPESCRIPT],
    githubLink: "https://github.com/zeus-12/plan",
    deployedLink: "https://plan.vishnuu.com",
    imageSrc:
      "https://3t8svmawgx.ufs.sh/f/l1Rzm4sjmoAfIyEvtCZRsbfWuJcAjPqXUzlwTD7e34rxG18H",
    isFeatured: true,
  },
  {
    title: "Uxie",
    shortDescription:
      "Pdf reader with note taking, annotations, multi-people collaboration support and LLM integration",
    description:
      "A pdf reader with notion-like note taking, annotations, multi-people collaboration support and LLM integration.",
    techStack: [
      TECH_STACK.NEXTJS,
      TECH_STACK.GPT,
      TECH_STACK.POSTGRESQL,
      TECH_STACK.PRISMA,
    ],
    deployedLink: "https://uxie.vercel.app",
    githubLink: "https://github.com/zeus-12/uxie",
    imageSrc: "/projects/uxie.png",
    isFeatured: true,
  },
  {
    title: "FMHY",
    shortDescription: "Wiki, Search, Guides for r/FMHY",
    description:
      "A full-stack website for a popular reddit community FMHY, including a comprehensive Wiki, Search and Guides. Built a service which periodically scrapes and cleans the data from their GitHub page.",
    techStack: [
      TECH_STACK.NEXTJS,
      TECH_STACK.PRISMA,
      TECH_STACK.EXPRESS,
      TECH_STACK.MYSQL,
    ],
    githubLink: "https://github.com/zeus-12/fmhy",
    deployedLink: "https://fmhy.vercel.app",
    imageSrc: "/projects/fmhy.png",
    isFeatured: true,
  },
  {
    title: "LLM Proxy",
    shortDescription:
      "One subscription, AI in every app. Exposes your Claude subscription as a local OpenAI-compatible endpoint.",
    description:
      "A menu-bar-only macOS app that turns your Claude Code or Codex subscription into a local, OpenAI-compatible API. Point any app that supports a custom OpenAI endpoint at it, and that app now has AI, powered by the subscription you already pay for. Supports streaming and as many endpoints as you want, one per port. Also exposes a reverse-engineered speech-to-text endpoint over WebSocket.",
    techStack: [TECH_STACK.SWIFT, TECH_STACK.SWIFTUI],
    githubLink: "https://github.com/zeus-12/llm-proxy",
    imageSrc:
      "https://3t8svmawgx.ufs.sh/f/l1Rzm4sjmoAfzXgW1No5o0w9dDYHk3GgKVBOERNIlJT1mPXx",
    isFeatured: false,
  },
  {
    title: "Tab",
    shortDescription:
      "A fast macOS window switcher with live previews and custom switching workflows, each with its own shortcut.",
    description:
      "A window switcher for macOS that lists every window across every Space with live previews. Lets you build multiple switching workflows, each with its own keyboard shortcut and its own rules for whether hidden or minimized apps show up.",
    techStack: [TECH_STACK.SWIFT, TECH_STACK.SWIFTUI],
    githubLink: "https://github.com/zeus-12/tab",
    imageSrc:
      "https://3t8svmawgx.ufs.sh/f/l1Rzm4sjmoAf9SsxiPI558FlTzKsOEuG1C64McjHw2tIko7D",
    isFeatured: false,
  },
  {
    title: "Scan",
    shortDescription:
      "Takes DICOM radiology scans and returns annotated findings plus a written report.",
    description:
      "Built for a radiology lab. Ingests DICOM scans, draws boxes on the exact slices where it finds something, lists the issues, and produces a written final report. Comes with an eval harness used to compare accuracy and cost across a bunch of different models.",
    techStack: [TECH_STACK.NEXTJS, TECH_STACK.TYPESCRIPT, TECH_STACK.AI_SDK],
    imageSrc:
      "https://3t8svmawgx.ufs.sh/f/l1Rzm4sjmoAfKeuhI4cy4FBiO65mqgIW1pZLTYkJhuoEvUaj",
    isFeatured: false,
  },
  {
    title: "Notch (WIP)",
    shortDescription:
      "Dynamic-Island-style companion for the MacBook notch, with an open standard any app can post to.",
    description:
      "A Dynamic-Island-style panel pinned to the MacBook notch, floating over full-screen apps on every Space. Ships a local socket API so any app can post notifications and live activities to it, instead of every app building its own notch layer. Callers are identified by code signature, with a per-app allowlist and rate limiting.",
    techStack: [TECH_STACK.SWIFT, TECH_STACK.SWIFTUI],
    isFeatured: false,
  },
  {
    title: "Blink (WIP)",
    shortDescription:
      "macOS menu-bar app that protects your eyes, posture and movement during long sessions.",
    description:
      "A menu-bar wellness app for long computer sessions: 20-20-20 eye breaks, sit/stand and hydration reminders, full-screen break overlays across every display, and on-device posture detection. Smart-pauses for full-screen apps, meetings and recordings, and never saves a camera frame.",
    techStack: [TECH_STACK.ELECTRON, TECH_STACK.TYPESCRIPT, TECH_STACK.SWIFT],
    isFeatured: false,
  },
  {
    title: "Mentora",
    shortDescription:
      "Ask doubts, share notes, find study buddy, access course details for students of IIT Madras",
    description:
      "An Academic portal for students of the campus, where they could ask doubts, upload notes, apply for a study-buddy, along with a detailed course page scraped from the Institute Department Websites.",
    techStack: [TECH_STACK.NEXTJS, TECH_STACK.MONGODB],
    githubLink: "https://github.com/zeus-12/mentora",
    deployedLink: "https://mentoraa.vercel.app",
    imageSrc: "/projects/mentora.png",
    isFeatured: false,
  },
  {
    title: "Everhealth",
    shortDescription:
      "A gamified mobile app featuring streaks, levels, an AI health feed, leaderboards, and dark mode.",
    description:
      "Mobile app that motivates patients to adhere to treatment plans and manage chronic conditions through the use of gamification techniques, with streak & level system, Health Feed AI doctor, leaderboards, and darkmode.",
    techStack: [
      TECH_STACK.REACT_NATIVE,
      TECH_STACK.FIREBASE,
      TECH_STACK.GPT,
      TECH_STACK.EXPO,
    ],
    githubLink: "https://github.com/zeus-12/Everhealth",
    deployedLink:
      "https://expo.dev/@vishnu_v12/gfg-hackathon?serviceType=classic&distribution=expo-go",
    imageSrc: "/projects/everhealth.png",
    isFeatured: true,
  },
  {
    title: "Ping",
    shortDescription:
      "Security app for IITM, where users can send live location requests during distress, allowing security to instantly access nearby cameras.",

    description:
      "Security app for IITM allowing users to send their location to their contacts in case of an emergency. Enabling the security to track the user's location, access and record nearby cameras.",
    techStack: [
      TECH_STACK.NEXTJS,
      TECH_STACK.EXPRESS,
      TECH_STACK.MONGODB,
      TECH_STACK.REACT_NATIVE,
      TECH_STACK.EXPO,
    ],
    githubLink: "https://github.com/zeus-12/ping-dashboard",
    imageSrc: "/projects/ping.png",
    isFeatured: true,
  },
  {
    title: "JMT Shaastra",
    shortDescription: "IITM Junior Make-A-Thon event's website.",
    description:
      "Developed a website for Junior Make-A-Thon event, part of Shaastra IITM from scratch, enabling for the smooth registration of over 3000 students from all over the country.",
    techStack: [TECH_STACK.NEXTJS, TECH_STACK.SHEETS_API],
    githubLink: "https://github.com/zeus-12/jmt-shaastra-22",
    deployedLink: "https://jmt23.vercel.app/",
    imageSrc: "/projects/jmt.png",
    isFeatured: false,
  },
  {
    title: "Comportal",
    shortDescription:
      "Complaint portal app we built during a 24 hour hackathon.",
    description:
      "Complaint portal app which could potentially replace the current institute complaint portal, build during a 24 hour hackathon.",
    techStack: [TECH_STACK.NEXTJS, TECH_STACK.MONGODB],
    githubLink: "https://github.com/zeus-12/comportal",
    deployedLink: "https://comportal.vercel.app",
    imageSrc: "/projects/comportal.png",
    isFeatured: false,
  },
  {
    title: "Grievance Portal",
    shortDescription: "Grievance portal for an MP serving Idukki Constituency.",
    description:
      "Grievance portal for an MP serving Idukki Constituency, benefiting 12 Lakhs+ citizens with their needs.",
    techStack: [TECH_STACK.NEXTJS, TECH_STACK.EXPRESS, TECH_STACK.POSTGRESQL],
    deployedLink: "https://deankuriakose.in",
    imageSrc: "/projects/mpportal.png",
    isFeatured: false,
  },
  {
    title: "IITM Mess Menu",
    shortDescription: "IITM Mess Menu app, updates based on day, week number.",
    description:
      "Mess Menu app for students of IITM, which automatically updates based on day and week number.",
    techStack: [TECH_STACK.NEXTJS],
    deployedLink: "https://foodentha.vercel.app",
    githubLink: "https://github.com/zeus-12/iitmess",
    imageSrc: "/projects/iitmess.png",
    isFeatured: false,
  },
];

export const FEATURED_PROJECTS = PROJECTS_DATA.filter(
  (project) => project.isFeatured,
);

export const slugifyProject = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
