# Bâtisseur website

Brand site for Bâtisseur (real estate investment education, Montréal). Built with **Next.js (App Router)**, statically generated for SEO. French at `/`, English at `/en`. Built by Ciftron.

## Pages
| French | English |
|---|---|
| `/` | `/en` |
| `/programme` | `/en/programme` |
| `/conferences` | `/en/conferences` |
| `/a-propos` | `/en/a-propos` |

Plus `/sitemap.xml` and `/robots.txt`, generated at build.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages prerendered)
```

## Deploy on Vercel
1. Import the repo in Vercel. The framework is detected as **Next.js** (no settings to change).
2. In Project → Settings → Environment Variables, add `NEXT_PUBLIC_SITE_URL` = the final domain, e.g. `https://www.premierimmeuble.com` (no trailing slash). It is used for canonical URLs, hreflang, Open Graph and the sitemap.
3. Add the domain in Project → Settings → Domains, then redeploy.
4. In Google Search Console, add the domain and submit `https://YOUR-DOMAIN/sitemap.xml`.

## SEO built in
- Static HTML for every page (Next.js prerendering).
- Per-page `<title>`, meta description, canonical URL, Open Graph and Twitter cards (`src/seo.js`).
- `hreflang` links between French and English (`fr-CA`, `en-CA`, `x-default`).
- JSON-LD structured data: EducationalOrganization, Person (Serujan), WebSite, FAQPage (home), Course (Blueprint), Event ×2 (conferences), BreadcrumbList, AboutPage.
- `sitemap.xml` with language alternates, `robots.txt`.
- Social share image: `public/og.jpg` (1200×630).
- Self-hosted fonts (Fontsource), lazy-loaded images, high-priority hero image.

## Where to edit
- **Page titles and descriptions, structured data:** `src/seo.js`
- **All text (FR + EN):** `src/content.js` and `src/landing-content.js`
- **Links, testimonial videos, founder photo:** `src/config.js`
- **Colours and fonts:** top of `src/styles.css`
- **Pages:** `src/views/*.jsx`; routes in `src/app/(fr)` and `src/app/(en)/en`

## Before launch
In `src/config.js`: `bookCall`, `calculator`, `nextEventList`, `instagram`, `facebook`, `email`.
In `src/content.js`: Serujan's bio (`about.founder.bio`, FR + EN).
In Vercel: `NEXT_PUBLIC_SITE_URL`.

## Copy rules
Québec French, always « tu ». Never promise returns, financing approval, passive income or income figures; never say risk-free or no money down. Member results shown with the "not guaranteed or typical" note.

## Deploy on Railway

The app runs as a normal Next.js server (`npm run build`, then `npm start`).
`npm start` listens on `0.0.0.0` and on the `PORT` that Railway provides.

1. On railway.com: **New Project → Deploy from GitHub repo →** `sathajasioff/Batisseur-website`.
2. Service **Variables**: add `NEXT_PUBLIC_SITE_URL` = the site's public URL, with no slash at the end
   (for example `https://batisseur-website-production.up.railway.app`, or the custom domain later).
   It is read at build time, so redeploy after you change it.
3. Service **Settings → Networking → Generate Domain** to get a public URL.
4. Custom domain: **Settings → Networking → Custom Domain**, then add the CNAME record Railway shows at your DNS provider.
   Update `NEXT_PUBLIC_SITE_URL` to the custom domain and redeploy.

Every push to `main` redeploys automatically (auto deploy connected on Railway, Dec 2026).

