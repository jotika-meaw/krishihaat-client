# KrishiHaat · client

Farm-to-home harvest pre-order platform for Bangladesh. Verified farmer groups list an upcoming harvest; city buyers pre-order it by the kilo and pay with SSLCommerz before it is picked.

This repository is the Next.js frontend. The API lives in the separate `krishihaat-server` repository.

> Status: Phase 2 (infrastructure). Pages are built in Phase 4. Live URL, demo credentials and the full feature list are added before submission.

## Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Styling | Tailwind CSS v4 with the approved design tokens (`src/app/globals.css`) |
| Components | shadcn/ui on Base UI (`base-nova` style) |
| Visual pieces | Magic UI: marquee, dot pattern, border beam, animated shiny text, bento grid, grid pattern |
| Interaction | Sonner (toasts), Vaul (mobile bottom sheets), cmdk (⌘K search), NumberFlow (animated numbers) |
| Motion | Motion (formerly Framer Motion) |
| Charts | Recharts through the shadcn chart component |
| Forms | react-hook-form with zod |
| Theme | next-themes (light and dark) |
| Fonts | Geist, with Hind Siliguri for Bangla and ৳ |

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Scripts: `dev`, `build`, `start`, `lint`.

## Environment variables

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | This site's URL |
| `NEXT_PUBLIC_API_URL` | The krishihaat-server URL |
| `NEXT_PUBLIC_IMGBB_API_KEY` | ImgBB key for profile and batch image uploads |

Secrets for MongoDB, BetterAuth, SSLCommerz and Gemini live only on the server.

## Project layout

```
src/
  app/                 routes (App Router)
  components/
    ui/                shadcn/ui and Magic UI primitives
    layout/            navbar, footer, sidebar, top bar
    home/ batches/ auth/ dashboard/ buyer/ operator/ admin/ payments/ ai/ shared/
  hooks/  lib/  types/
design/                Phase 1 design board (open design/index.html)
public/images/         sample harvest photographs (credits in design/CREDITS.md)
```

## Design

The approved UI design is in `design/` (open `design/index.html` in a browser). Photographs are openly licensed; sources and licences are listed in `design/CREDITS.md`.
