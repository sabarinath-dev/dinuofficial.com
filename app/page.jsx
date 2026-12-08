import { preload } from "react-dom";
import Portfolio from "@/components/Portfolio";
import { SITE, SEO } from "@/content/site";
import { pageMeta, ldJson, faqSchema } from "@/lib/seo";

export const metadata = pageMeta({ title: SEO.title, absoluteTitle: true, description: SEO.description, path: "/" });

export default function Home() {
  preload(SITE.heroArt, { as: "image", fetchPriority: "high" });   // the hero shards all draw this picture
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqSchema()) }} />
      <Portfolio />
    </>
  );
}
