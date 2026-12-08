import { notFound } from "next/navigation";
import { PageShell } from "@/components/Chrome";
import { Article } from "@/components/Pages";
import { POSTS } from "@/content/site";

export const dynamicParams = false;
export function generateStaticParams() { return POSTS.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params, p = POSTS.find(x => x.slug === slug);
  return p ? { title: p.title, description: p.excerpt, openGraph: { title: p.title, description: p.excerpt, type: "article", images: [p.cover] } } : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!POSTS.some(p => p.slug === slug)) notFound();
  return <PageShell><Article slug={slug} /></PageShell>;
}
