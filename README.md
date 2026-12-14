# Nadia Karim — Personal Branding Website 

> **Live demo:** https://refat-dev.github.io/nadia-karim-leadership/  
> **Repository:** https://github.com/refat-dev/nadia-karim-leadership

## GitHub Pages deployment

The live demo is a static build published from the `gh-pages` branch:

```bash
npm install
npm run build:pages   # static build for https://refat-dev.github.io/nadia-karim-leadership/
```

`build:pages` builds the site under the `/nadia-karim-leadership/` base path and runs `scripts/gh-pages.mjs`, which prefixes the base path and adds `scripts/gh-shim.js`.

GitHub Pages can't run server code, so on the live demo the shim handles the `/api/*` calls in the browser. Forms, validation and the other flows still work, but the data is saved in your browser's localStorage, and every message says "(Demo mode: saved in your browser.)". To store real submissions on a server, deploy the normal Node build (`npm run build` + `npm start`), as described below.


A personal brand site for a fictional leadership coach, keynote speaker and author. Its signature pattern comes from **themarcus.com**: a **giant name with a parallax photo collage** flying over it, a **full-screen statement menu** and a **dark/light theme toggle**.

## Pages
Home (intro, expertise, achievements, selected work, testimonials, CTA) · About (professional background timeline, credentials, recognition) · Work (programmes, books, talks showcase) · Speaking (keynote topics) · Contact (working form) · custom error/404

## Features
- **Contact form** is a SvelteKit **form action** (`src/routes/contact/+page.server.js`). It works **without JavaScript** and is enhanced with `use:enhance`. It has server validation with per-field messages, keeps entered values on error, uses a honeypot, and stores entries in `DATA_FILE`. `?type=speaking` pre-selects the enquiry type
- Theme toggle saved to localStorage and applied before paint (no flash)
- SEO: SSR pages with per-route `<title>` and description, robots.txt

## Motion
| Effect | How |
|---|---|
| Sticky giant name that fades/scales away while 6 collage tiles move at different speeds | GSAP ScrollTrigger (`data-speed`, `data-fade-scroll`) |
| Word-mask reveals, staggered fade-ups, count-up stats | `src/lib/motion.js` |
| Full-screen statement menu (fly in, staggered links), burger morph | Svelte transitions |
| Route transitions (fly in / fade out keyed on path) | `{#key}` + Svelte transitions |
| Work rows: italic swap, swatch grows; talk cards lift; theme button spins | CSS |
| Lenis smooth scroll | — |

Reduced motion turns everything off.

## Stack
SvelteKit 2 + Svelte 5 · @sveltejs/adapter-node · GSAP + ScrollTrigger · Lenis · Fraunces + Inter (self-hosted).

## Run
```bash
npm install
npm run dev              # http://localhost:3009
npm run build
PORT=3009 ORIGIN=http://localhost:3009 npm start     # node build
```
`ORIGIN` must match your public URL in production (SvelteKit CSRF protection for form actions).

## Photography

All photos are free images from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license) and served from the Unsplash CDN in WebP/AVIF with responsive `srcset` and lazy loading. They are listed in `src/lib/images.js`; replace the ids there to use your own photos.

| Image | Photographer (Unsplash) | File |
|---|---|---|
| Portrait of Nadia Karim outdoors | [@rejaul_creativedesign](https://unsplash.com/@rejaul_creativedesign) | [image](https://images.unsplash.com/photo-1764740128390-4196892b3f61) |
| Speaker addressing a large audience with a microphone | [@az_damariss](https://unsplash.com/@az_damariss) | [image](https://images.unsplash.com/photo-1715610258704-e8f9f5710fe0) |
| Diverse group attending a workshop presentation | [@spliff_dj_joe](https://unsplash.com/@spliff_dj_joe) | [image](https://images.unsplash.com/photo-1776039325185-8fd3d46af4e6) |
| Notebook and pens on a table at a programme session | [@maks_d](https://unsplash.com/@maks_d) | [image](https://images.unsplash.com/photo-1776512377708-6b4eb702505e) |
| Open book beside a cup of coffee | [@americanaez225](https://unsplash.com/@americanaez225) | [image](https://images.unsplash.com/photo-1742867114109-c09040395c09) |
| Two women in a one-to-one coaching conversation | [@cherrydeck](https://unsplash.com/@cherrydeck) | [image](https://images.unsplash.com/photo-1603202662706-62ead3176b8f) |
| Podcast microphone on a stand | [@jukkaaalho](https://unsplash.com/@jukkaaalho) | [image](https://images.unsplash.com/photo-1590602847861-f357a9332bbc) |
| Coach in conversation with a participant across a table | [@ageing_better](https://unsplash.com/@ageing_better) | [image](https://images.unsplash.com/photo-1764173039056-3cc602fef942) |
| Book and two cups of coffee on a table | [@danielbuhat](https://unsplash.com/@danielbuhat) | [image](https://images.unsplash.com/photo-1647774469542-d8df9c2e23cd) |
| Woman speaking on stage with a microphone | [@reskp](https://unsplash.com/@reskp) | [image](https://images.unsplash.com/photo-1679579664878-2c025e3f87b0) |
| Diverse team collaborating in a bright office | [@wocintechchat](https://unsplash.com/@wocintechchat) | [image](https://images.unsplash.com/photo-1573164574511-73c773193279) |
| Speaker at a podium holding a microphone | [@az_damariss](https://unsplash.com/@az_damariss) | [image](https://images.unsplash.com/photo-1715610237622-748477adf2e4) |
| Woman speaking into a microphone on stage | [@amonwatdumkrut](https://unsplash.com/@amonwatdumkrut) | [image](https://images.unsplash.com/photo-1772419216340-fd8abb4f55de) |
| Speaker presenting in front of a projector screen | [@plag](https://unsplash.com/@plag) | [image](https://images.unsplash.com/photo-1733222814719-9c756a54ad92) |
