import { notFound } from "next/navigation";
import { PageShell } from "@/components/Chrome";
import { WorkIndex } from "@/components/Pages";
import { SITE, SHOW_WORK } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Work", description: `Digital marketing case studies by ${SITE.shortName}.`, path: "/work" });

/* hidden (404) until SHOW_WORK is switched on in content/site.js */
export default function Page() {
  if (!SHOW_WORK) notFound();
  return <PageShell><WorkIndex /></PageShell>;
}
