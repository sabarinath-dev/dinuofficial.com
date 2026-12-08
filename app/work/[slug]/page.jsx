import { notFound } from "next/navigation";
import { PageShell } from "@/components/Chrome";
import { CaseStudy } from "@/components/Pages";
import { PROJECTS, SHOW_WORK } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return SHOW_WORK ? PROJECTS.map(p => ({ slug: p.slug })) : []; }
export async function generateMetadata({ params }) {
  const { slug } = await params, p = PROJECTS.find(x => x.slug === slug);
  return p ? pageMeta({ title: p.title, description: p.summary, path: `/work/${p.slug}`, image: p.img }) : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!SHOW_WORK || !PROJECTS.some(p => p.slug === slug)) notFound();
  return <PageShell><CaseStudy slug={slug} /></PageShell>;
}
