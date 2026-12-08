# dinuofficial.com — portfolio base

Plain HTML/CSS/JS, no build step.

## Preview
Double-click `index.html`, or for the most reliable result run a tiny local server in this folder:

    python -m http.server 8000

then open http://localhost:8000

## Where to edit
- `js/content.js` — all text (name, roles, bio, stats, projects, services, skills, tools, phone/WhatsApp).
- `assets/` — placeholder images. Replace `hero-banner.svg` (1775x785), `portrait.svg` (4:5) and `projects/p1..p9.svg` (16:9) with your own files (jpg/png/webp is fine; update the paths in `content.js`).
- `css/style.css` — colours live at the top in `:root` (`--accent` etc.).
- `js/main.js` — the motion. Each effect is a numbered block.
