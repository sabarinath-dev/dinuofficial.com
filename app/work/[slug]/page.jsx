import { notFound } from "next/navigation";
import { PageShell } from "@/components/Chrome";
import { CaseStudy } from "@/components/Pages";
import { PROJECTS, SHOW_WORK } from "@/content/site";

export const dynamicParams = false;
export function generateStaticParams() { return SHOW_WORK ? PROJECTS.map(p => ({ slug: p.slug })) : []; }
export async function generateMetadata({ params }) {
  const { slug } = await params, p = PROJECTS.find(x => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!SHOW_WORK || !PROJECTS.some(p => p.slug === slug)) notFound();
  return <PageShell><CaseStudy slug={slug} /></PageShell>;
}
