/* =====================================================================
   SEO helpers: page metadata and schema.org structured data (JSON-LD).
   Everything is built from content/site.js, so the text, phone, city and
   socials stay the same in the page, the share previews and the schema.
   Test the output with https://search.google.com/test/rich-results
   ===================================================================== */
import { SITE, SEO, SERVICES, PILLS, FAQS, POSTS } from "@/content/site";

export const NAME = SITE.name.split(" ").map(w => w[0] + w.slice(1).toLowerCase()).join(" ");   // "Dinu Shibu"
export const abs = path => new URL(path, SITE.url).toString();
const ID = { person: abs("/#person"), business: abs("/#business"), website: abs("/#website") };

/* ---------- page metadata ---------- */
/* share picture for pages without their own: a saved copy of app/opengraph-image.jsx (the home page uses that file directly) */
const DEFAULT_IMAGE = { url: "/assets/og-default.png", width: 1200, height: 630, alt: `${NAME}, ${SEO.jobTitle.toLowerCase()} in ${SEO.cityAlt}` };
/* openGraph is replaced (not merged) by each page, so every page builds its own through this */
export function pageMeta({ title, description, path, image, imageAlt, type = "website", published, modified, absoluteTitle }) {
  const ogTitle = absoluteTitle ? title : title ? `${title} · ${NAME}` : SEO.title;
  return {
    ...(title ? { title: absoluteTitle ? { absolute: title } : title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type, url: path, siteName: NAME, locale: "en_IN", title: ogTitle, description,
      images: [image ? { url: image, alt: imageAlt || ogTitle } : DEFAULT_IMAGE],
      ...(type === "article" ? { publishedTime: published, modifiedTime: modified || published, authors: [abs("/")] } : {}),
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: [image || DEFAULT_IMAGE.url] },
  };
}

/* ---------- structured data ---------- */
const city = { "@type": "City", name: SEO.city, alternateName: SEO.cityAlt };
const address = { "@type": "PostalAddress", addressLocality: SEO.city, addressRegion: SEO.region, addressCountry: SEO.country };
const sameAs = SITE.socials.map(s => s.href);

export function personSchema() {
  return {
    "@type": "Person", "@id": ID.person, name: NAME, alternateName: SITE.shortName, url: abs("/"),
    jobTitle: SEO.jobTitle, description: SITE.bio, image: abs(SITE.portrait),
    email: "mailto:" + SITE.email, telephone: SITE.phoneTel, address, homeLocation: city,
    knowsAbout: PILLS, sameAs,
    ...(SEO.training ? { alumniOf: { "@type": "EducationalOrganization", name: SEO.training } } : {}),
    worksFor: { "@id": ID.business },
  };
}

/* a service-area business: city, region and country only (no street address is published) */
export function businessSchema() {
  return {
    "@type": "ProfessionalService", "@id": ID.business, name: NAME, url: abs("/"),
    description: SEO.description, image: abs(SITE.portrait), logo: abs("/assets/brand-emblem-apple.png"),
    telephone: SITE.phoneTel, email: SITE.email, address,
    areaServed: [city, { "@type": "State", name: SEO.region }, { "@type": "Country", name: SEO.countryName }],
    founder: { "@id": ID.person }, sameAs, knowsAbout: PILLS,
    hasOfferCatalog: {
      "@type": "OfferCatalog", name: "Digital marketing services",
      itemListElement: SERVICES.map(s => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.desc, provider: { "@id": ID.business }, areaServed: city } })),
    },
  };
}

export function websiteSchema() {
  return { "@type": "WebSite", "@id": ID.website, url: abs("/"), name: NAME, description: SEO.description, inLanguage: "en-IN", publisher: { "@id": ID.person } };
}

export function faqSchema(items = FAQS) {
  return { "@type": "FAQPage", mainEntity: items.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
}

export function breadcrumbSchema(trail) {
  return { "@type": "BreadcrumbList", itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })) };
}

const words = p => (p.body || []).reduce((n, b) => n + String(b.h || b.p || b.quote || (b.list || []).join(" ")).split(/\s+/).filter(Boolean).length, 0);
export function postSchema(p) {
  const url = abs(`/blog/${p.slug}`);
  return {
    "@type": "BlogPosting", "@id": url + "#article", mainEntityOfPage: url, url, headline: p.title, description: p.excerpt,
    image: [abs(p.cover)], datePublished: p.date, dateModified: p.updated || p.date, inLanguage: "en-IN",
    articleSection: p.cat, wordCount: words(p) || undefined,
    author: { "@id": ID.person, "@type": "Person", name: NAME, url: abs("/") }, publisher: { "@id": ID.person }, isPartOf: { "@id": ID.website },
  };
}

export function blogSchema() {
  return {
    "@type": "Blog", "@id": abs("/blog#blog"), url: abs("/blog"), name: `${NAME} · Insights`, inLanguage: "en-IN", publisher: { "@id": ID.person },
    blogPost: POSTS.map(p => ({ "@type": "BlogPosting", headline: p.title, url: abs(`/blog/${p.slug}`), datePublished: p.date })),
  };
}

/* one <script type="application/ld+json"> holding a @graph; "<" is escaped so text can't close the tag */
export const ldJson = (...nodes) => JSON.stringify({ "@context": "https://schema.org", "@graph": nodes.flat() }).replace(/</g, "\\u003c");

/* responsive WebP versions of a cover (made next to the .jpg): "<name>-640.webp 640w, <name>-1200.webp 1200w" */
export const coverSet = src => { const b = src.replace(/\.(jpe?g|png)$/i, ""); return b === src ? "" : `${b}-640.webp 640w, ${b}-1200.webp 1200w`; };
