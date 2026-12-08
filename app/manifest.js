import { SITE, SEO } from "@/content/site";
import { NAME } from "@/lib/seo";

/* /manifest.webmanifest: name, colours and icon when the site is saved to a phone's home screen */
export default function manifest() {
  return {
    name: `${NAME} · ${SEO.jobTitle}`, short_name: SITE.shortName, description: SEO.description,
    start_url: "/", display: "standalone", background_color: "#08080A", theme_color: "#08080A",
    icons: [{ src: SITE.logo, sizes: "any", type: "image/svg+xml" }, { src: "/assets/brand-emblem-apple.png", sizes: "180x180", type: "image/png" }],
  };
}
