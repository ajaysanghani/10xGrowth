# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev                    # Start the site in dev mode (port 3000)
pnpm build                  # Production build
pnpm check                  # TypeScript type checking

# Equivalent filtered forms (used by Vercel):
pnpm turbo run dev --filter=10xgrowth-website
pnpm turbo run build --filter=10xgrowth-website
```

There is no test suite configured.

## Architecture

The **10xGrowth marketing website** — a Next.js 15 App Router site in a small Turborepo. There is no login and no database. Form submissions are saved to a **Notion database**.

### Repo structure

```
├── apps/
│   └── 10xgrowth/          # 10xGrowth website (Next.js 15, port 3000)
├── packages/
│   ├── ui/                 # @platform/ui — shadcn/ui components, Providers, LegalArticle, utils
│   ├── config/             # @platform/config — AppConfig interface, AppConfigProvider context
│   └── tailwind-config/    # @platform/tailwind-config — Shared Tailwind preset
├── turbo.json
└── pnpm-workspace.yaml
```

### Internal packages (no build step)

Packages use TypeScript source directly — no bundler. Next.js transpiles them via `transpilePackages` in `next.config.ts`.

### Site identity via React Context

`apps/10xgrowth/src/config.ts` satisfies the `AppConfig` interface (name, domain, email). `layout.tsx` wraps children in `<AppProviders>` (AppConfigProvider + Providers). `LegalArticle` reads it via `useAppConfig()`.

### Page structure pattern

Pages in `apps/10xgrowth/src/app/` are thin wrappers that export metadata and render a view component from `src/views/`. The words live in `src/content/`, one file per page or group of pages. Views are built from `src/components/site/` inside `<Shell>` (header, main, footer, sticky phone button). Links that may lead to a section of the same page use `SiteLink` (`ButtonLink` and `TextLink` already do); a plain `<a href="#...">` breaks the back button. Add new public pages to `src/app/sitemap.ts`.

### Positioning

Read `docs/positioning.md` before writing or changing copy. In short: clients keep their own team and tools, and 10xGrowth adds experts, systems, AI agents and Studio on Demand around them. Every page has two doors: **Book a Discovery Meet** for clients and **Join the ecosystem** for people and companies who want to contribute.

### Shared content

- **The four additions** (`additions` in `src/content/shared.ts`): experts, systems, AI agents, Studio on Demand. They drive the menu, the home page and the colour of every page (`strand`).
- **"You bring / We add"** (`FitPairs`): the positioning as a table. Every service, studio and partner page has one; keep it when adding a page.
- **Menu and footer links**: `src/content/nav.ts`.
- **Services** (`/services/<slug>`): copy in `src/content/services.ts`, one layout in `src/views/ServiceDetail.tsx`.
- **Studios** (`/studio/<slug>`): copy in `src/content/studio-pages.ts`, one layout in `src/views/StudioDetail.tsx`.
- **Specialist profiles**: copy in `src/content/specialists.ts`, one layout in `src/views/SpecialistProfile.tsx`. Link each person from `team` in `src/content/shared.ts`.
- **How an expert works / offerings**: `src/content/approaches.ts` with `views/Approach.tsx`, and `src/content/offerings.ts` with `views/Offerings.tsx`. Quotes there are the person's own words.
- **Partner pages** (`/partner/<slug>`): copy in `src/content/partner-pages.ts`, one layout in `src/views/PartnerLanding.tsx`. To add one, add an entry there, a card in `partners` (`src/content/shared.ts`) and a line in `sitemap.ts`. Partner cards link to our own pages, never to the partner's site. Element 31 has its own page (`src/content/e31.ts`, `src/views/E31Czar.tsx`).
- **Join** (`/join`): the five roles are in `src/content/join.ts`. `/join?role=<slug>#apply` opens the form with that role chosen.
- **Webinars** (`/webinar`, `/webinar/<slug>`): one page per presenter, with several sessions from simple to advanced; addresses carry no dates. Sessions, dates and copy are in `src/content/webinars.ts`, layouts in `src/views/Webinars.tsx` and `src/views/WebinarDetail.tsx`. A session without `date` shows "Date to be announced" and still takes registrations. Write for businesses with traction, not early startups. Past sessions leave the form and the lists by themselves (pages refresh hourly). To add a presenter, add an entry there and a line in `sitemap.ts`. Registrations are sent as `subject: "Webinar: <name>"`.
- **90-day planner** (`/first-90-days`): plans and wording in `src/content/first-90-days.ts`, the tool in `components/plan/Planner.tsx`. It uses the same nine gaps as the home page gap finder (`gaps` in `src/content/home.ts`), so a new gap needs a plan too. The answers live in the address (`?gaps=leads,crm&org=sme&goal=sales`), which is how a plan is shared.
- **Client stories**: `stories` in `src/content/shared.ts`; entries with `isPlaceholder: true` are never shown. Case study pages live under `src/app/case-studies/`.
- **Growth Sprint price**: set `GROWTH_SPRINT_FROM` in `src/content/shared.ts` to show a starting price everywhere.
- **Home page film**: the play button in the hero drawing (`components/home/HeroFilm.tsx`, words in `homeFilm`) opens `public/film/10xgrowth-wide.mp4`, or `-tall.mp4` on a phone held upright. Nothing is downloaded before the press. Both are filmed from the home page itself with `scripts/film-home.cjs`, so film again when the page, the phone number or the email changes. The welcome and closing cards are written in that script.
- **WhatsApp QR code** (`components/site/WhatsAppQr.tsx`): beside the contact forms, only on wide screens. It is drawn from the link, so it follows `WHATSAPP_HREF`.
- **Share image**: `defaultShareImage` in `src/lib/page-metadata.ts`. It shows the headline, so make a new one if the headline changes. A page that sets its own `openGraph` must list `images`, or it gets none.
- **Team**: `group: "lead"` or `"specialist"` in `team`.
- **Sticky mobile button** (`MobileCtaBar`): hidden while any `[data-cta-zone]` element is on screen.

### Forms → Notion

- **Schemas** (`src/lib/forms.ts`): `contactSchema` and `newsletterSchema` are shared by the client forms and the API routes. `discoveryMeetSchema`, `joinSchema` and `applianceSchema` extend the first one for a single form and are sent as a contact.
- **Client hooks** (`src/hooks/use-contact.ts`, `use-newsletter.ts`): POST to the API routes. Contact forms replace themselves with a confirmation (`components/site/Sent.tsx`); failures and the newsletter use a toast.
- **API routes** (`src/app/api/contact`, `src/app/api/newsletter`): validate, then call `createNotionSubmission()`.
- **Notion client** (`src/lib/notion.ts`, server-only): creates a page in the Notion database via the REST API.
- **Lead source** (`src/lib/lead-source.ts`, `components/LeadSourceTracker.tsx`): records landing page, external referrer, UTM tags and the pages viewed this session (sessionStorage). Both hooks send it as `source`; the API routes append a "— Lead source —" block to the Notion **Message** (no extra Notion property needed).

Forms using it: homepage `ContactSection` (contact + newsletter), the partner pages and the planner (`EnquiryBand`, the same `DiscoveryMeetForm`, sent as `subject: "Partner: <name>"` or `"90-day plan"`), the Join form (`components/join/JoinForm.tsx`, sent as `subject: "Join: <role>"`) and the E31 Czar enquiry form (`components/e31/E31Form.tsx`, sent as `subject: "E31 Czar Secure AI Appliance Enquiry"`). `src/lib/enquiry.ts` lets the gap finder, the planner and the E31 savings estimator start the message off; nothing is sent until the visitor submits.

The Notion database must have these properties (case-sensitive): **Name** (Title), **Email** (Email), **Phone** (Phone), **Type** (Select), **Message** (Text). `Type` is `Contact`, `Newsletter`, or the form's `subject`; Notion creates new select options automatically. Optional: **Website** (Select), filled with `10xgrowth.com` so several sites can share one database; if the column is missing, the row is saved without it.

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NOTION_API_KEY` | Yes | Secret of the Notion internal integration |
| `NOTION_DATABASE_ID` | Yes | Database the integration has been connected to |

Local values go in `apps/10xgrowth/.env.local` (see `.env.example`). Any new env var must also be added to the `env` array in `turbo.json`, or Vercel won't pass it to the build.

### UI components

`packages/ui/src/components/` contains only the shadcn/ui components the site uses, plus our own `LegalArticle`. Add others with the shadcn CLI when needed. Do not manually edit the shadcn ones; regenerate via the shadcn CLI if updates are needed.

Site-specific components live in `apps/10xgrowth/src/components/`: `brand/` (kolam drawings, the "together" words), `site/` (building blocks for every page), `home/`, `plan/`, `agents/`, `join/`, `e31/`, `sections/` (forms), `Navigation` and `Footer`.

### Styling

Tailwind CSS v3 with shared preset from `@platform/tailwind-config`. The palette is explained at the top of the app's `globals.css`; the Tailwind names are in `apps/10xgrowth/tailwind.config.ts`.

- **Colour means something**: orange is experts, blue is systems, green is AI agents, red is Studio on Demand. Use them for lines and marks, never for text. Indigo (`neel`) is the ground, marigold (`genda`) is the main button and the contributor band. Keep the indigo dark enough for all four. The logo is purple on its own; `logo-on-dark.svg` has a lighter flower for indigo.
- **Type**: one self-hosted variable font, Anek Latin (`src/fonts/`). Headings use its wider cut. The file holds Latin letters, common punctuation and ₹, so other scripts need another font; the Indian-language words are drawn shapes in `public/together.svg` (source in `src/content/together.ts`).
- **Kolam**: `src/lib/kolam.ts` draws every pattern from rules (dots first, closed lines around them); `components/brand/Kolam.tsx` renders it.
- **Motion is light**: a drawing draws itself once (`.draws` on load, `DrawOnView` on scroll) and then stays still. No loops, no fade-in on every section. Everything is visible without JavaScript and with reduced motion.

### Vercel Deployment

Vercel deploys automatically from GitHub (`ajaysanghani/10xGrowth`, the `origin` remote): pushing to `main` updates the live site, other branches get a preview.

- Root Directory: **empty (repo root)**
- Framework Preset: Next.js
- Build Command: `pnpm turbo run build --filter=10xgrowth-website`
- Install Command: `pnpm install`
- Output Directory: default (do not override)
