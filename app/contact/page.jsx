import { PageShell } from "@/components/Chrome";
import { ContactPage } from "@/components/Pages";
import { SITE } from "@/content/site";
import { NAME, abs, pageMeta, ldJson, breadcrumbSchema } from "@/lib/seo";

export const metadata = pageMeta({
  title: `Contact a Digital Marketer in ${SITE.location.split(",")[0]}`, path: "/contact",
  description: `Talk to ${NAME} about SEO, social media, content or Google Ads for your business. Send an enquiry by WhatsApp, email or phone.`,
});

/* the FAQ below is marked up once, on the home page (Google asks for one marked-up copy per site) */
export default function Page() {
  const contact = { "@type": "ContactPage", "@id": abs("/contact#page"), url: abs("/contact"), name: `Contact ${NAME}`, about: { "@id": abs("/#business") } };
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(contact, breadcrumbSchema([["Home", "/"], ["Contact", "/contact"]])) }} />
      <ContactPage />
    </PageShell>
  );
}
