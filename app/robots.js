import { abs } from "@/lib/seo";

/* /robots.txt. The 3-D ability card (public/ability-card) only opens inside the page, so crawlers skip it. */
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/ability-card/" },
    sitemap: abs("/sitemap.xml"),
  };
}
