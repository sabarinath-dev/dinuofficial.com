# Dinu Portfolio: WordPress theme

The dinuofficial.com site as a classic WordPress theme. It reuses the same CSS, motion code, 3-D ability card and images as the Next.js site, so a fresh install looks and moves the same. Everything is editable in wp-admin, and no paid plugins are needed.

## Install

1. Zip the `dinu` folder (the zip must contain `dinu/style.css` at its top level). Or use `dinu.zip` if one was built.
2. In WordPress, go to **Appearance > Themes > Add New > Upload Theme**, upload the zip and click **Activate**.
3. On activation the theme imports the demo content once:
   - the Services, Why, Process, Skills, Tools, Testimonials, FAQ and Projects lists
   - the two blog posts, with their cover images in the Media Library
   - the pages **Home**, **Insights** (`/blog/`) and **Contact** (`/contact/`, using the "Contact" template)
   - front page = Home and posts page = Insights, if no front page was set yet
   - permalinks = `/blog/%postname%/`, if they were still "Plain"

   You can run the import again from **Dinu Site > Text, images & SEO > Import / Export**. It only adds what is missing and never overwrites your edits.
4. Add the menus under **Appearance > Menus** if you want: "Dinu: main navigation", "Dinu: footer Pages column" and "Dinu: footer On this site column". Until you do, the links from the Dinu Site settings are used. Menus from a previous theme are not picked up. A menu link to a page whose slug matches a home section (about, services, process, faq...) jumps to that section.

## Where to edit what

| What | Where |
|---|---|
| Name, intro, about text, hero, contact details, socials, form text, blog text, ability card, SEO, share image, Search Console / Bing codes, and every small label (form fields, contact captions, buttons, pop-ups, 404 page) | **Dinu Site > Text, images & SEO** (tabs) |
| Services, Why work with me, Process steps, Skills, Tools, Testimonials, FAQ, Projects | **Dinu Site > (list name)**. Drag order with the Order field. Each item has its own fields. |
| Colours (all 11 site colours), fonts (any Google Font), motion (on/off, speeds, intro loader, shard gap, tilt, scatter, particles, cursor, grain, glow orbs, scroll reveal, card swing, rail ease, testimonial and marquee speed) | **Appearance > Customize > Dinu: design & motion** (live preview) |
| Home page sections: turn on or off, drag to reorder | **Appearance > Customize > Dinu: design & motion > Home sections** |
| Blog posts | **Posts**. Featured image = card cover. "Sticky" = the big featured card. Category = the filter chip. The "Article card" box sets the read time. |
| Per-page SEO title, description, noindex | The **SEO** box under each post or page (only shown when no SEO plugin is active) |

Settings can be exported to a JSON file and imported on another site from the Import / Export tab.

## SEO plugins

The theme prints its own titles, meta descriptions, canonical links, Open Graph and Twitter tags, robots rules and schema.org data (Person, ProfessionalService with services and service area, WebSite, FAQPage, Blog, BlogPosting, ContactPage, breadcrumbs). These match the Next.js site.

If **Yoast SEO**, **Rank Math**, **All in One SEO** or **SEOPress** is active, the theme steps back automatically. The plugin then handles titles, descriptions, previews, sitemaps and its own schema, and the theme adds only the local-business and FAQ data. You can force this under **Dinu Site > Text, images & SEO > SEO tab > Theme SEO output** (Auto / Always / Off). Use Off if your plugin already outputs a LocalBusiness and FAQ schema, to avoid duplicates.

WordPress's own sitemap (`/wp-sitemap.xml`) is used when no plugin is active. The user archive is left out of it, and Projects are left out while the Work section is hidden.

## Keeping it in sync with the Next.js site

The demo content comes from `content/site.js`. After changing that file, run this from the repository root:

```
node wordpress-theme/tools/export-content.mjs
```

It rewrites `dinu/inc/demo-content.json`. That only changes the defaults and the demo import; content already edited in WordPress stays as it is.

`dinu/assets/css/main.css` is a copy of `app/globals.css`, `dinu/assets/js/motion.js` and `skill-rail.js` are ports of `lib/motion.js` and `lib/skillRail.js`, and `dinu/ability-card/` is a copy of `public/ability-card/`. Copy changes across by hand.

## Requirements

WordPress 6.3 or newer and PHP 7.4 or newer.
