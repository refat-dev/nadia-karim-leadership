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
