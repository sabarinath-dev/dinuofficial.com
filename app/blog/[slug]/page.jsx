import { notFound } from "next/navigation";
import { PageShell } from "@/components/Chrome";
import { Article } from "@/components/Pages";
import { POSTS } from "@/content/site";
import { pageMeta, ldJson, postSchema, breadcrumbSchema } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return POSTS.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params, p = POSTS.find(x => x.slug === slug);
  return p ? pageMeta({ title: p.title, description: p.excerpt, path: `/blog/${p.slug}`, image: p.cover, imageAlt: p.coverAlt, type: "article", published: p.date, modified: p.updated }) : {};
}

export default async function Page({ params }) {
  const { slug } = await params, p = POSTS.find(x => x.slug === slug);
  if (!p) notFound();
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(postSchema(p), breadcrumbSchema([["Home", "/"], ["Insights", "/blog"], [p.title, `/blog/${p.slug}`]])) }} />
      <Article slug={slug} />
    </PageShell>
  );
}
