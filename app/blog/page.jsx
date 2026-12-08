import { PageShell } from "@/components/Chrome";
import { BlogIndex } from "@/components/Pages";
import { BLOG } from "@/content/site";

export const metadata = { title: "Insights", description: BLOG.intro };

export default function Page() {
  return <PageShell><BlogIndex /></PageShell>;
}
