# dinuofficial.com — portfolio (Next.js)

## Run it locally
1. Install Node.js 20 or newer (LTS) from https://nodejs.org if you don't have it.
2. Open a terminal in this folder and run:

       npm install
       npm run dev

3. Open http://localhost:3000. Edits to the files reload the page automatically.

For a production build: `npm run build` then `npm start`.

## Where to edit
- `content/site.js`: all text and image paths — name, roles, bio, email, location, availability, socials, stats,
  projects + case studies, services ("what you get"), skills, tools (with Daily / Learning / Exploring status),
  why-me points, process steps, testimonials, FAQ, enquiry-form options and blog posts.
- `public/assets/`: placeholder images. Replace `hero-banner.svg` (1775x785), `portrait.svg` (4:5) and `projects/p1..p9.svg` (16:9) with your own (jpg/png/webp is fine; update the paths in `content/site.js`).
- `app/globals.css`: styles. The Crimson Noir colours and the three font variables are at the top in `:root`; fonts (Syne, Geist, JetBrains Mono) load in `app/layout.jsx`.
- `components/Portfolio.jsx`: the home page layout.
- `components/Sections.jsx`: shared sections (why me, process, testimonials, FAQ, insights preview, contact + enquiry form).
- `components/Pages.jsx`: sub-pages — `/work`, `/work/<slug>` case studies, `/blog`, `/blog/<slug>` articles, `/contact`.
- `components/Chrome.jsx`: nav, footer, background shared by every page.
- `lib/motion.js`: every animation and interaction, one numbered block per effect.

The previous plain-HTML version is kept in `_static-version/` for reference.
