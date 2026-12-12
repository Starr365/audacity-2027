# The Audacity Conference 2027

Web application for **The Audacity Conference 2027: Building Success Systems** (Lagos Edition — 23 January 2027 at Celebr8 Center HQ, Ikeja, Lagos).

## Tech Stack

- **Framework:** Next.js 14.2.18 (App Router)
- **Language:** TypeScript 5 (`strict` mode)
- **UI & Styling:** React 18, Tailwind CSS v4 (`@tailwindcss/postcss` + CSS `@theme` tokens in `app/globals.css`)
- **Animations:** Framer Motion 11
- **Typography:** `Poppins` loaded via `next/font/google` in `app/layout.tsx`

## Getting Started

### Prerequisites

- Node.js 18.17+ and npm

### Installation & Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the optimized production bundle |
| `npm run start` | Serve the production build locally |
| `npx tsc --noEmit` | Run TypeScript type checking |

## Environment Variables

Create a `.env.local` file in the project root when needed:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics 4 measurement ID (`G-XXXXXXX`). Loaded via `next/script` in `app/layout.tsx` when set. |
| `EXPORT` | No | Set `EXPORT=1` during builds to enable Next.js static export (`output: 'export'`) in `next.config.mjs`. |

## Project Structure

```text
├── app/
│   ├── globals.css          # Tailwind v4 @theme brand tokens, base layer, and custom keyframes
│   ├── layout.tsx           # Root layout, Poppins font setup, metadata, optional GA4 script
│   ├── page.tsx             # Landing page section composition
│   └── admin/page.tsx       # Insights dashboard route (/admin)
├── components/
│   ├── ui/                  # Reusable primitives (BrandLogo, ActionButton, PersonCard, TiltCard, etc.)
│   ├── landing/             # Landing page sections (Navbar, HeroSection, CountdownSection, etc.)
│   └── admin/               # Dashboard widgets for /admin
├── data/
│   ├── conference.ts        # Centralized event copy, speakers, tickets, FAQs, sponsors, and links
│   └── admin.ts             # Sample analytics dataset for /admin
├── lib/
│   ├── links.ts             # Selar checkout URL builder with UTM tagging and click tracking
│   └── track.ts             # window.dataLayer event dispatcher
├── types/
│   └── conference.ts        # Shared TypeScript interfaces
└── public/
    └── people/              # Speaker & host portraits
```

<!-- ## Configuration & Assets

- **Event content & links:** Update speakers, ticket tiers, FAQs, partner email (`SPONSOR_EMAIL`), countdown target (`EVENT_TARGET_MS`), and social links (`SOCIAL_LINKS`) in `data/conference.ts`.
- **Speaker portraits:** Located in `public/people/` (`olushola.jpg`, `debola.jpg`, `ibukun.jpg`, `iren.jpg`, `triciabiz.jpg`). `PersonCard` falls back to initials if an image fails to load.
- **Gallery photos:** Place `1.jpg` through `6.jpg` inside `public/gallery/`. Branded placeholder tiles render until images are provided.
- **Brand logo:** Defined in `components/ui/BrandLogo.tsx`. Replace the inline SVG mark with an `<img>` pointing to official artwork when available.
- **Analytics:** Ticket CTAs automatically append `utm_source=website&utm_medium=cta&utm_content=<location>` and push `buy_click` events to `window.dataLayer` via `lib/track.ts`. -->

## Deployment

- **Vercel:** Connect the repository and deploy with default Next.js settings (`npm run build`).
- **Static export:** Run `EXPORT=1 npm run build` to generate static files via `next.config.mjs`.

<!--
## Admin insights (`/admin`)
- Shows SAMPLE data for the pitch. Wire it to real numbers (GA4 / Plausible / your own store) before launch.
- Add real auth before exposing `/admin` publicly (e.g. Vercel password protection or NextAuth).
- Buy buttons already tag Selar links with `utm_source=website&utm_content=<hero|general|prime|footer|navbar|cities>` and push a `buy_click` event to `window.dataLayer` (`lib/track.ts`).
- To collect real data: create `.env.local` with `NEXT_PUBLIC_GA_ID=G-XXXXXXX` and read the numbers in Google Analytics, or feed them into `/admin`.
- Completed sales stay in Selar. The admin page has a box to type that number in for the funnel.
-->
