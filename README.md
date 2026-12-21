# Client site starter

Reusable starter for client websites: **Next.js + Payload CMS**, French/English, SEO basics, and scroll animations with **GSAP + Lenis**.
The client (or you) edits all content in the admin panel at `/admin`.

## Run it locally

```bash
pnpm install
cp .env.example .env        # then set PAYLOAD_SECRET to a long random string
pnpm seed                   # sample content + admin user admin@example.com / changeme123
pnpm dev                    # http://localhost:3000  ·  admin: http://localhost:3000/admin
```

## Starting a new client site

1. Copy this repo (GitHub "Use this template", or clone and push to a new repo).
2. `src/site.config.ts`: languages, default language, and what the catalog is called (services or products).
   If you rename `catalog.path`, also rename the folder `src/app/(frontend)/[locale]/services`.
3. `src/app/(frontend)/styles.css`: brand colors, radius, spacing (the `:root` block at the top).
4. `src/app/(frontend)/[locale]/layout.tsx`: brand fonts (any Google Font through `next/font`).
5. `src/redirects.ts`: old page addresses from the client's previous site, so they keep their Google ranking.
6. Log into `/admin`, change the admin password, and fill in **Business info**, **Home page**, and the services or products.

## What's inside

| Where | What |
| --- | --- |
| `src/collections/Services.ts` | Services or products: title, summary, price, photo, rich description, order |
| `src/globals/SiteSettings.ts` | Business name, logo, phone, WhatsApp, email, address, hours, socials, main button |
| `src/globals/Home.ts` | Home page: hero, about, how it works, FAQ, closing call to action |
| `src/components/motion/` | `SmoothScroll` (Lenis), `Reveal` (fade in on scroll), `Parallax`, `SplitHeading` (words rise in) |
| `src/components/sections/` | The home page sections |
| `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts` | Titles, descriptions, social previews, language alternates, sitemap |

Every page is available at `/fr/...` and `/en/...`; `/` redirects to the default language.
The main button links to the booking or order URL from Business info, or to WhatsApp when that is empty.
Animations are turned off for visitors who ask their device for reduced motion.

## Going live

SQLite (`payload.db`) is fine for local work. For production on Vercel, switch to Postgres:
`pnpm add @payloadcms/db-postgres`, swap `sqliteAdapter` for `postgresAdapter` in `src/payload.config.ts`, and set
`DATABASE_URL` to a hosted database (Neon and Supabase have free tiers). Uploaded images also need cloud storage there
(for example `@payloadcms/storage-vercel-blob`). Set `NEXT_PUBLIC_SITE_URL` to the real domain.

## Checks

```bash
pnpm lint
pnpm build
pnpm seed && pnpm test   # integration + end-to-end tests (needs a Chromium for Playwright)
```
