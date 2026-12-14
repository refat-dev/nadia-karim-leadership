# Nadia Karim — Personal Branding Website (Website 09)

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
