import { PageShell } from "@/components/Chrome";
import { BlogIndex } from "@/components/Pages";
import { BLOG } from "@/content/site";
import { pageMeta, ldJson, blogSchema, breadcrumbSchema } from "@/lib/seo";

export const metadata = pageMeta({ title: "Digital Marketing Insights", description: BLOG.intro, path: "/blog" });

export default function Page() {
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(blogSchema(), breadcrumbSchema([["Home", "/"], ["Insights", "/blog"]])) }} />
      <BlogIndex />
    </PageShell>
  );
}
