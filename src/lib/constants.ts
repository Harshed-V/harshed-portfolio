export const NAV = [
  { label: "WORK", href: "#work" },
  { label: "SKILLS", href: "#skills" },
  { label: "BIO", href: "#bio" },
  { label: "CONTACT", href: "#contact" },
];

export const SKILLS = [
  { icon: "terminal", label: "JAVA / DSA" },
  { icon: "language", label: "PYTHON" },
  { icon: "layers", label: "REACT.JS" },
  { icon: "api", label: "FLASK API" },
  { icon: "storage", label: "MYSQL" },
  { icon: "query_stats", label: "POWER BI" },
];

export const PROJECTS = [
  {
    no: "01.",
    tag: "DISTRACTION-FREE WRITING",
    title: "ZEN NOTES",
    bgText: "ZEN",
    desc: "A minimal, distraction-free writing space designed for clarity and focus. Features native markdown support, instant autosave, and real-time writing insights in a serene digital environment.",
    chips: ["REACT 19", "TANSTACK START", "TAILWIND 4.0", "TYPESCRIPT"],
    image: "/assets/projects/zen.png",
    link: "https://zen-notes-v2.vercel.app/",
    github: "https://github.com/Harshed-V/Zen-Notes",
  },
  {
    no: "02.",
    tag: "DEVELOPER SIGNALS",
    title: "TECH TREND MONITOR",
    bgText: "TECH",
    desc: "A Flask-based web application that aggregates developer signals from GitHub, Dev.to, Hacker News, and Reddit into one unified interface. Features AI trend analysis, an analytics dashboard, event tracking, and automated email reporting.",
    chips: ["FLASK", "PYTHON", "REST API", "AUTOMATION"],
    image: "/assets/projects/tech.png",
    link: "https://tech-trend-monitor.onrender.com/",
    github: "https://github.com/Harshed-V/Tech_Trend_Monitor",
  },
  {
    no: "03.",
    tag: "GEOSPATIAL INTELLIGENCE",
    title: "OUTREACH GEO-HEATMAP",
    bgText: "HEAT",
    desc: "A data-driven web application to visualize school outreach potential across Tamil Nadu districts using an interactive choropleth map. Features robust data normalization pipelines, hybrid fuzzy matching for district resolution, and dynamic GeoJSON rendering.",
    chips: ["REACT", "LEAFLET", "PYTHON", "FLASK", "FUSE.JS"],
    image: "/assets/projects/heatmap.png",
    link: "https://school-outreach-geo-heatmap-system.vercel.app/",
    github: "https://github.com/Harshed-V/School-Outreach-Geo-Heatmap-System",
  },
  {
    no: "04.",
    tag: "CLIENT-SIDE WEB APP",
    title: "IMPRESSIVE NOTES",
    bgText: "NOTE",
    desc: "A clean, fully offline note-taking web application built with Vanilla JavaScript and LocalStorage architecture. Features instant search, folder organization, tag filtering, bulk actions, and a sleek dark mode interface.",
    chips: ["HTML5", "CSS3", "VANILLA JS", "LOCALSTORAGE"],
    image: "/assets/projects/impressive-notes.png",
    link: "https://impressivenotesapp.netlify.app/",
    github: "https://github.com/Harshed-V/Impressive-notes-app",
  },
];

export const ACCREDITATIONS = [
  { issuer: "NPTEL", title: "ADVANCED DSA", sub: "ALGORITHMIC MASTERY" },
  { issuer: "UDEMY", title: "FULL STACK MASTER", sub: "END-TO-END DEVELOPMENT" },
  { issuer: "SKILL RACK", title: "PLATINUM LEVEL", sub: "COMPETITIVE CODING" },
];
