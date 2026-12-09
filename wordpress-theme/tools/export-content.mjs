/* Copies the Next.js site's content (content/site.js) into the WordPress theme as its demo content.
   Run from the repo root:  node wordpress-theme/tools/export-content.mjs
   Writes wordpress-theme/dinu/inc/demo-content.json, which "Import demo content" in wp-admin reads.
   Image paths "/assets/x" become "theme:assets/img/x" (files inside the theme). */
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const C = await import(pathToFileURL(resolve("content/site.js")).href);
const img = v => (typeof v === "string" && v.startsWith("/assets/") ? "theme:assets/img/" + v.slice(8) : v);
const deep = v => Array.isArray(v) ? v.map(deep) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x)])) : img(v);
const keys = ["SITE", "SEO", "STATS", "SHOW_WORK", "PROJECTS", "CASE_DEFAULTS", "PILLS", "SERVICES", "SKILLS", "TOOL_STATUS", "TOOLS", "WHY", "PROCESS", "TESTIMONIALS", "FAQS", "ENQUIRY", "BLOG", "POSTS", "ABILITY"];
const out = Object.fromEntries(keys.map(k => [k, deep(C[k])]));
writeFileSync("wordpress-theme/dinu/inc/demo-content.json", JSON.stringify(out, null, 1));
console.log("wrote wordpress-theme/dinu/inc/demo-content.json:", keys.map(k => `${k}${Array.isArray(out[k]) ? "(" + out[k].length + ")" : ""}`).join(" "));
