import { notFound } from "next/navigation";
import { PageShell } from "@/components/Chrome";
import { WorkIndex } from "@/components/Pages";
import { SITE, SHOW_WORK } from "@/content/site";

export const metadata = { title: "Work", description: `Case studies by ${SITE.name}.` };

/* hidden (404) until SHOW_WORK is switched on in content/site.js */
export default function Page() {
  if (!SHOW_WORK) notFound();
  return <PageShell><WorkIndex /></PageShell>;
}
