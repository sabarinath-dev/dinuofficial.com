/* =====================================================================
   CONTENT — every piece of demo text and every image lives here.
   Edit this file to make the site yours; main.js does not need to change.
   ===================================================================== */
const SITE = {
  name: "DINU DEMO",                 // hero headline, logo, footer
  shortName: "DINU",                 // "About ___." and the photo caption
  kicker: "Your Title • X Years Experience",
  role1: "Primary Role",
  role2: "Secondary Role",
  tagline: "A one-line tagline about what you do goes here.",
  bio: "This is placeholder bio text. Write two or three sentences about who you are, what you do, the kind of people or brands you work with, and what makes your work different. Keep it warm and specific.",
  footerLine: "Your title here.",
  phoneDisplay: "+00 00000 00000",
  phoneTel: "+0000000000",            // used for the "Call" link
  whatsappNumber: "0000000000",       // digits only, with country code
  whatsappGreeting: "Hi Dinu, I visited your portfolio and would like to talk.",
  moreLink: "#contact",               // "Ask for full case studies" button (Drive / Notion / Behance link later)
  loaderWords: ["EVERY", "IDEA", "DESERVES", "A", "STAGE"], // last word is shown in red

  /* images: swap these files in /assets for your own (keep the same names, or change paths here) */
  heroArt: "assets/hero-banner.svg",  // banner behind the hero, aspect 1775:785
  portrait: "assets/portrait.svg",    // about-section photo, aspect 4:5
};

const STATS = [
  { value: 5,  suffix: "+", label: "Years of Experience" },
  { value: 6,  suffix: "",  label: "Core Services" },
  { value: 40, suffix: "+", label: "Projects Delivered" },
];

/* 9 cards fill a 3x3 grid at the end of the scroll animation */
const PROJECTS = [
  { cat: "Category 1", title: "Project Title One",   sub: "Short line · What you did · Result", img: "assets/projects/p1.svg" },
  { cat: "Category 2", title: "Project Title Two",   sub: "Short line · What you did · Result", img: "assets/projects/p2.svg" },
  { cat: "Category 3", title: "Project Title Three", sub: "Short line · What you did · Result", img: "assets/projects/p3.svg" },
  { cat: "Category 4", title: "Project Title Four",  sub: "Short line · What you did · Result", img: "assets/projects/p4.svg" },
  { cat: "Category 5", title: "Project Title Five",  sub: "Short line · What you did · Result", img: "assets/projects/p5.svg" },
  { cat: "Category 6", title: "Project Title Six",   sub: "Short line · What you did · Result", img: "assets/projects/p6.svg" },
  { cat: "Category 7", title: "Project Title Seven", sub: "Short line · What you did · Result", img: "assets/projects/p7.svg" },
  { cat: "Category 8", title: "Project Title Eight", sub: "Short line · What you did · Result", img: "assets/projects/p8.svg" },
  { cat: "Category 9", title: "Project Title Nine",  sub: "Short line · What you did · Result", img: "assets/projects/p9.svg" },
];

const PILLS = ["Skill One", "Skill Two", "Skill Three", "Skill Four", "Skill Five", "Skill Six", "Skill Seven", "Skill Eight"];

const SERVICES = [
  { title: "Service Number One",   desc: "One or two lines describing this service and the result a client gets from it.", badge: "Core", price: "Custom quote" },
  { title: "Service Number Two",   desc: "One or two lines describing this service and the result a client gets from it.", price: "Custom quote" },
  { title: "Service Number Three", desc: "One or two lines describing this service and the result a client gets from it.", price: "Custom quote" },
  { title: "Service Number Four",  desc: "One or two lines describing this service and the result a client gets from it.", price: "Custom quote" },
  { title: "Service Number Five",  desc: "One or two lines describing this service and the result a client gets from it.", price: "Custom quote" },
  { title: "Service Number Six",   desc: "One or two lines describing this service and the result a client gets from it.", price: "Custom quote" },
];

const SKILLS = [
  { title: "Skill Area One",   sub: "Sub label",  level: "Advanced",   pct: 90 },
  { title: "Skill Area Two",   sub: "Sub label",  level: "Advanced",   pct: 86 },
  { title: "Skill Area Three", sub: "Sub label",  level: "Advanced",   pct: 85 },
  { title: "Skill Area Four",  sub: "Sub label",  level: "Advanced",   pct: 88 },
  { title: "Skill Area Five",  sub: "Sub label",  level: "Advanced",   pct: 84 },
  { title: "Skill Area Six",   sub: "Sub label",  level: "Proficient", pct: 78 },
  { title: "Skill Area Seven", sub: "Sub label",  level: "Advanced",   pct: 82 },
  { title: "Skill Area Eight", sub: "Sub label",  level: "Proficient", pct: 74 },
];

/* [name, 2-letter badge, badge text colour, badge background] — split across two marquee rows */
const TOOLS = [
  ["Tool One", "T1", "#ffb300", "#2b1d00"], ["Tool Two", "T2", "#7ab3ff", "#0b1d3d"], ["Tool Three", "T3", "#8ab4f8", "#0b1f44"],
  ["Tool Four", "T4", "#6ea8ff", "#0a1a3d"], ["Tool Five", "T5", "#ff9a52", "#2a1405"], ["Tool Six", "T6", "#6ea8ff", "#06142e"],
  ["Tool Seven", "T7", "#4db6f5", "#0a2236"], ["Tool Eight", "T8", "#9bb8ff", "#0e1a38"], ["Tool Nine", "T9", "#fff", "#00a6d6"],
  ["Tool Ten", "10", "#111", "#ffe01b"], ["Tool Eleven", "11", "#fff", "#ff7a59"], ["Tool Twelve", "12", "#fff", "#25b85a"],
  ["Tool Thirteen", "13", "#fff", "#2b2f36"], ["Tool Fourteen", "14", "#fff", "#10a37f"],
];
