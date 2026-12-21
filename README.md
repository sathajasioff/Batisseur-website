# Bâtisseur website

Brand site for Bâtisseur (real estate investment education, Montréal). React + Vite, clean white theme, French by default with an English toggle. Built by Ciftron.

## Pages
- `/` Home: hero, core idea, beliefs, audiences, what you learn, the 4-step Bâtisseur path, free Skool community (Niveau 1 Bâtisseur), Score Bâtisseur, testimonials, FAQ
- Header links to the free Skool community and the member area (Skool classroom)
- `/programme` Bâtisseur Blueprint
- `/conferences` Conferences (next date + past events)
- `/a-propos` About and founder

## Run locally
```bash
npm install
npm run dev
```

## Deploy on Vercel
1. Push this folder to a GitHub repo (e.g. `batisseur-website`).
2. In Vercel: Add New → Project → import the repo. Framework preset: **Vite**. Build command `npm run build`, output `dist`.
3. Add the domain in Project → Settings → Domains.

`vercel.json` already rewrites all routes to `index.html`, so `/programme` etc. work on refresh.

## Where to edit
- **All text (FR + EN):** `src/content.js`
- **Links, testimonial videos, founder photo:** `src/config.js`
- **Colours and fonts:** top of `src/styles.css` (`:root`); greens are taken from the logo
- **Logo files:** `public/logo-mark.png` (header), `public/logo-full.png` (dark wordmark, footer), `public/logo-full-white.png` (white wordmark, for dark backgrounds), `public/favicon.png`

## Before launch (fill these in)
In `src/config.js`:
- `bookCall`: booking calendar link (every "Réserve un appel" button)
- `calculator`: Le Score Bâtisseur page
- `nextEventList`: "Avertis-moi" form for the next conference
- `instagram`, `facebook`, `email`
- `TESTIMONIAL_VIDEOS`: the 3 February 2026 video testimonials (embed URLs)
- `FOUNDER_PHOTO`: put the photo in `/public` and set its path

In `src/content.js`:
- Serujan's bio (`about.founder.bio`, FR + EN)
- Check the Blueprint phases and "what's included" against the real program

In `src/styles.css`: exact brand colours and fonts once confirmed.

## Copy rules
Québec French, always « tu ». Never promise returns, financing approval, passive income or income figures; never say risk-free or no money down.
