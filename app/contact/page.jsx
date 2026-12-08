import { PageShell } from "@/components/Chrome";
import { ContactPage } from "@/components/Pages";
import { SITE } from "@/content/site";

export const metadata = { title: "Contact", description: `Talk to ${SITE.name} about SEO, social media, content or Google Ads for your business.` };

export default function Page() {
  return <PageShell><ContactPage /></PageShell>;
}
