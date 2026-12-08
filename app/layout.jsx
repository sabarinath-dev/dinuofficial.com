import "./globals.css";
import { Syne, Geist, JetBrains_Mono } from "next/font/google";
import { SITE } from "@/content/site";

/* Headlines: Syne · Body & UI: Geist · Labels & numbers: JetBrains Mono.
   Each font is exposed as a CSS variable used in app/globals.css (:root). */
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono", display: "swap" });

/* Page titles read "<page> · Dinu Shibu". The share preview image is app/opengraph-image.jsx. */
const NAME = SITE.name.split(" ").map(w => w[0] + w.slice(1).toLowerCase()).join(" ");
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${NAME} · Digital marketing freelancer in ${SITE.location.split(",")[0]}`, template: `%s · ${NAME}` },
  description: SITE.tagline,
  icons: { icon: { url: SITE.logo, type: "image/svg+xml" }, apple: "/assets/brand-emblem-apple.png" },
  openGraph: { type: "website", siteName: NAME, locale: "en_IN", url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#08080A" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${geist.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="loading" suppressHydrationWarning>{children}</body>
    </html>
  );
}
