import { POSTS, SHOW_WORK, PROJECTS } from "@/content/site";
import { abs } from "@/lib/seo";

/* /sitemap.xml: every page that should be found in search. /work is listed only once SHOW_WORK is on. */
export default function sitemap() {
  const newest = POSTS.map(p => p.updated || p.date).sort().pop();
  return [
    { url: abs("/"), lastModified: newest, changeFrequency: "monthly", priority: 1 },
    { url: abs("/blog"), lastModified: newest, changeFrequency: "weekly", priority: .8 },
    { url: abs("/contact"), changeFrequency: "yearly", priority: .7 },
    ...POSTS.map(p => ({ url: abs(`/blog/${p.slug}`), lastModified: p.updated || p.date, changeFrequency: "yearly", priority: .6, images: [abs(p.cover)] })),
    ...(SHOW_WORK ? [{ url: abs("/work"), changeFrequency: "monthly", priority: .7 }, ...PROJECTS.map(p => ({ url: abs(`/work/${p.slug}`), changeFrequency: "yearly", priority: .5 }))] : []),
  ];
}
