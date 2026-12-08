import "./globals.css";
import { Syne, Geist, JetBrains_Mono } from "next/font/google";
import { SITE, SEO } from "@/content/site";
import { NAME, ldJson, personSchema, businessSchema, websiteSchema } from "@/lib/seo";

/* Headlines: Syne · Body & UI: Geist · Labels & numbers: JetBrains Mono.
   Each font is exposed as a CSS variable used in app/globals.css (:root). */
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono", display: "swap" });

/* Page titles read "<page> · Dinu Shibu". The share preview image is app/opengraph-image.jsx.
   Each page sets its own canonical URL and share preview through pageMeta() in lib/seo.js. */
const verification = process.env.GOOGLE_SITE_VERIFICATION || SEO.googleVerification;
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SEO.title, template: `%s · ${NAME}` },
  description: SEO.description,
  applicationName: NAME,
  authors: [{ name: NAME, url: SITE.url }],
  creator: NAME,
  publisher: NAME,
  category: "Digital marketing",
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  icons: { icon: { url: SITE.logo, type: "image/svg+xml" }, apple: "/assets/brand-emblem-apple.png" },
  ...(verification ? { verification: { google: verification } } : {}),
};

export const viewport = { themeColor: "#08080A", colorScheme: "dark" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${syne.variable} ${geist.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="loading" suppressHydrationWarning>
        {/* who Dinu is and what the business offers, on every page (schema.org, read by search engines) */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(websiteSchema(), personSchema(), businessSchema()) }} />
        {children}
      </body>
    </html>
  );
}
