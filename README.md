# Gera Developments — Next.js frontend

Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4. Headless WordPress backend lives in `../cms`.

## Run locally

```bash
cp .env.example .env.local   # fill GERA_API_KEY from the CMS wp-config
npm install
npm run dev                  # http://localhost:3000
```

`npm run build && npm start` for a production build. Scripts: `dev`, `build`, `start`, `lint`.

## Implemented screens

| Route             | Figma                          | Notes |
| ----------------- | ------------------------------ | ----- |
| `/`               | "Homepage" (node `1751:5979`)  | Hero with Ask Gera search, stats, gallery, celebrity associations, projects + property finder, insights, trust carousel, awards, CTA, FAQs. |
| `/realty-reports` | "Report LP" (node `1751:9156`) | Realty Reports landing page. |

## Structure

```text
app/
  layout.tsx               fonts, side rail, footer
  realty-reports/page.tsx  page composition
  api/leads/route.ts       server proxy to CMS POST /wp-json/gera/v1/leads
components/
  layout/                  SideRail (rail + menu overlay), Footer, Container
  ui/                      Button / ButtonLink / TextLink, SectionHeading, CarouselNav
  forms/                   ReportDownloadForm, NewsletterForm
  sections/home/           homepage sections
  sections/report/         realty report sections
lib/
  content/home.ts          homepage content (static until CMS content is entered)
  content/realty-report.ts realty report content
  hooks/useCarousel.ts     scroll-snap carousel driven by prev/next buttons
  leads.ts, site.ts        form submit + validation, nav and contact links
types/realty-report.ts     content model types
public/images/             assets exported from Figma (brand/, icons/, report/)
```

## Design tokens

Colours and text styles from Figma are in `app/globals.css` (`--color-*`, `.type-*`).

**Fonts:** the design uses **Futura** (Light/Medium) and **Canela** (Light), which are licensed. Until the licence files are provided, Jost and Cormorant (Google Fonts) stand in. To switch, add these files and nothing else needs to change:

```text
public/fonts/futura-light.woff2
public/fonts/futura-medium.woff2
public/fonts/canela-light.woff2
```

## Forms

Both forms post to `/api/leads`, which adds the CMS API key server-side and forwards the visitor IP for rate limiting. Only `report_download` and `newsletter` are accepted, and the report form requires the consent checkbox (DPDP). Leads appear in WP admin under **Leads**.

## Deviations from Figma (intentional)

- **Hero and stats sizes:** the hero title and Market Pulse stat numbers are 120px and 96px in Figma, which overflow at 1440px. They are scaled down so they fit.
- **Inventory Overhang stat:** in Figma it uses Canela 40px, unlike the other stats. It now matches the rest.
- **Hidden elements:** the segment tags and the left carets in the audience card are at 0% opacity in Figma. The tags are revealed on hover; the carets are left out.
- **Menu overlay:** the project images panel shows two featured projects. Sub-links under Projects and Media Centre expand inline.

## Homepage notes

- **Hero:** the brand film button opens a player once `home.hero.brandFilmUrl` is set. The Ask Gera bar sends the question to `/search?q=…`, ready to hand over to the chatbot.
- **Animated strips:** the photo strip and the celebrity names ticker scroll endlessly. They pause on hover and stop for users who prefer reduced motion.
- **Hover states:** project cards reveal their summary and "View Project" on hover or focus, and the awards reveal their source. Both are hidden states in the Figma file.
- **Trust carousel:** the 3-slide carousel auto-advances every 6 seconds and pauses on hover.
- **Property finder:** submits a GET to `/projects` with the filters in the URL.
- **Pending homepage copy:** trust slides 2 and 3 (lorem ipsum in Figma), 4 of the 6 FAQ answers, and the brand film URL. All are marked COPY PENDING in `lib/content/home.ts`.

## Pending content (Realty Reports)

These are marked in `lib/content/realty-report.ts`:

- The "What This Means For You" intro: Figma has lorem ipsum.
- The Investor and Developer takeaways: Figma only has Homebuyers.
- Data for the other three map metrics (Avg. Price, Sales Volume, Inventory). Until it arrives, those rankings show as locked.
- Archive card 4 reads "July 2024 | Issue 1" in Figma. It has been set to January 2024, which needs confirming.
- Real phone, WhatsApp and email (`NEXT_PUBLIC_GERA_*`) and the social profile URLs (CMS Site Settings).
- The archive detail pages (`/realty-reports/...`) and the other routes in the menu are not built yet.
