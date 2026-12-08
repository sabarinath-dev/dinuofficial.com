/** @type {import('next').NextConfig} */
const nextConfig = {
  /* the 3-D ability card (public/ability-card) loads ~800 KB of three.js and fonts. Let browsers keep
     them, so the card opens from cache: vendor files and fonts never change, the card code may. */
  async headers() {
    return [
      { source: "/ability-card/vendor/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
      { source: "/ability-card/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
      { source: "/ability-card/:file(card.js|index.html)", headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=604800" }] },
    ];
  },
};
export default nextConfig;
