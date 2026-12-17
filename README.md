# KrishiHaat · client

## Purpose

KrishiHaat is a farm-to-home harvest pre-order platform for Bangladesh where verified farmer groups list an upcoming harvest and city buyers pre-order it by the kilo before it is picked. Buyers pay in advance with SSLCommerz, operators manage their batches and fulfilment from their dashboard, and an admin manages crops, verifies operators and monitors all transactions.

| | Link |
| --- | --- |
| Live site | https://krishihaat-client-chi.vercel.app |
| Live API | https://krishihaat-server-jade.vercel.app |
| Client repository (this one) | https://github.com/jotika-meaw/krishihaat-client |
| Server repository | https://github.com/jotika-meaw/krishihaat-server |

This repository is the Next.js frontend. The Express API lives in the separate [krishihaat-server](https://github.com/jotika-meaw/krishihaat-server) repository.

## Key features

- Public site: home page with the latest open batches, harvest batches list, batch details, About page and the AI Harvest Assistant.
- Server-side search, category and district filters, sorting, and pagination (9 per page) on `/batches`, with every value kept in the URL so a reload or shared link keeps the same results.
- Pre-order with a live total: quantity in whole kilos updates the subtotal, delivery charge and total (animated with NumberFlow) as the buyer types, and the server recomputes the total on submit.
- SSLCommerz payment: the buyer is redirected to the SSLCommerz gateway and returns to `/payment/success`, `/payment/fail` or `/payment/cancel` with a receipt.
- Role dashboards: buyer (overview, orders, payment history), operator (overview, add/edit batches, batch orders, status changes) and admin (analytics with charts, crops, users and operator verification, all batches, transactions), plus a shared profile page.
- AI features (Gemini, called through the server API only): the Harvest Assistant for buyers and an AI batch description writer for operators. See "AI features" below.
- Dark mode (next-themes), responsive layouts for mobile, tablet and desktop, and Bangladeshi formatting: ৳ prices, all 64 districts, Bangladeshi phone validation, and the Hind Siliguri font for Bangla text and the ৳ sign.

## Demo accounts

Created by `npm run seed` in the `krishihaat-server` repository.

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@krishihaat.com | Admin@123 |
| Operator (verified) | operator@krishihaat.com | Operator@123 |
| Operator (verified) | operator2@krishihaat.com | Operator@123 |
| Operator (waiting for verification) | operator3@krishihaat.com | Operator@123 |
| Buyer | user@krishihaat.com | User@1234 |
| Buyer | user2@krishihaat.com | User@1234 |

Test payment: the API supports SSLCommerz (sandbox) and Stripe (test mode), chosen with `PAYMENT_PROVIDER`. With Stripe, pay with card `4242 4242 4242 4242`, any future expiry date and any 3-digit CVC. With SSLCommerz, use its sandbox test cards or mobile banking test numbers.

## Assignment challenges

| Challenge | Where it lives |
| --- | --- |
| 1. Server-side search, filter and sort on harvest batches | Client: `src/app/(public)/batches/page.tsx` reads `search`, `category`, `district` and `sort` from the URL and `src/components/batches/batches-toolbar.tsx` writes them back to the URL. Server: `getBatches` in `krishihaat-server/src/app/modules/batch/batch.service.ts` builds the MongoDB query. |
| 2. Token verification and role-based middleware | Client: `authApi` in `src/lib/use-api.ts` sends the BetterAuth JWT as `Authorization: Bearer <token>` (token from `src/lib/auth-client.ts`). Server: `verifyToken`, `verifyUser`, `verifyOperator` and `verifyAdmin` in `krishihaat-server/src/app/middlewares/auth.ts` (401 for a missing/bad token, 403 for the wrong role or an unverified operator). |
| 3. Server-side pagination on harvest batches | Client: `src/app/(public)/batches/page.tsx` (9 per page, `page` kept in the URL so filters and pagination stay correct together) and `src/components/shared/pager.tsx`. Server: `getBatches` returns the page plus `total`/`totalPages` meta using `skip`/`limit`. |
| 4. No overselling of a batch | Server: `krishihaat-server/src/app/modules/payment/payment.service.ts` reduces `availableKg` with one atomic conditional `findOneAndUpdate` after the SSLCommerz Validation API confirms payment; the buyer who loses the race is cancelled with `refund_pending` and redirected with `soldOut=1`. Client: `src/components/payments/payment-success.tsx` shows the "paid, but the batch sold out" receipt. |

## AI features

Both features run Gemini on the server only (`krishihaat-server/src/app/modules/ai/`); the client calls the API and the Gemini API key never reaches the browser.

- **Harvest Assistant** (`/assistant`, buyers only): the buyer asks in plain language (for example "10 kg of good mango in Dhaka this month"). The server sends the currently open batches and active crops from the database to Gemini, which replies in text and recommends batches by id; the server only returns recommendations whose ids exist in that list (up to 3), rendered as batch cards in `src/components/ai/assistant-chat.tsx`.
- **AI batch description writer** (operator add/edit batch form): the operator picks a crop and district, optionally adds keywords, and clicks "Write with AI". `src/components/operator/batch-form.tsx` calls `POST /api/ai/batch-description` and inserts the draft into the description field for the operator to edit before publishing.

## Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Styling | Tailwind CSS v4 with the approved design tokens (`src/app/globals.css`) |
| Components | shadcn/ui on Base UI (`base-nova` style) |
| Visual pieces | Magic UI: marquee, dot pattern, border beam, animated shiny text, bento grid, grid pattern |
| Interaction | Sonner (toasts), Vaul (mobile bottom sheets), cmdk (Cmd+K search), NumberFlow (animated numbers) |
| Motion | Motion (formerly Framer Motion) |
| Charts | Recharts through the shadcn chart component |
| Forms | react-hook-form with zod |
| Theme | next-themes (light and dark) |
| Fonts | Geist, with Hind Siliguri for Bangla and ৳ |

## Local development

The client needs the API on port 5050 and a MongoDB database (BetterAuth stores its collections in the same `krishihaat` database as the API). Without Atlas, the server repo can start a seeded in-memory database.

1. Start the seeded local database and the API from `krishihaat-server`:

   ```bash
   cd ../krishihaat-server
   npm install
   npm run dev:db   # seeded in-memory MongoDB on port 27999; keep this running, data is lost when it stops
   ```

   ```bash
   DATABASE_URL=mongodb://127.0.0.1:27999/krishihaat npm run dev   # API on http://localhost:5050
   ```

2. Start the client:

   ```bash
   cd ../krishihaat-client
   npm install
   cp .env.example .env.local   # then fill in the values (see Environment variables)
   npm run dev                  # http://localhost:3000
   ```

   With the in-memory database, set `DATABASE_URL` in `.env.local` to `mongodb://127.0.0.1:27999/krishihaat` so BetterAuth uses the same seeded database. With Atlas instead, use the Atlas connection string in both repositories and run `npm run seed` in `krishihaat-server` once.

Scripts: `dev`, `build`, `start`, `lint`, `test:e2e` (Playwright end-to-end tests; the script is added separately).

## Environment variables

See `.env.example`. Public values:

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | This site's URL (`http://localhost:3000` locally) |
| `NEXT_PUBLIC_API_URL` | The krishihaat-server URL (`http://localhost:5050` locally) |
| `NEXT_PUBLIC_IMGBB_API_KEY` | ImgBB key for profile and batch image uploads |

Server-side only (never prefixed with `NEXT_PUBLIC_`):

| Name | Purpose |
| --- | --- |
| `BETTER_AUTH_SECRET` | BetterAuth session/JWT signing secret |
| `BETTER_AUTH_URL` | This site's URL, used as the JWT issuer the API verifies against |
| `BETTER_AUTH_TRUSTED_ORIGINS` | Allowed browser origins for auth requests |
| `DATABASE_URL` | MongoDB connection string for BetterAuth (database `krishihaat`, same as the API) |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google sign-in credentials |
| `NEXT_PUBLIC_PAYMENT_PROVIDER` | `sslcommerz` (default) or `stripe`; must match the API's `PAYMENT_PROVIDER`. Only changes which gateway the payment text names |
| `ALLOW_LOCAL_IMAGES` | Local development only: lets next/image load seed photos from `http://localhost` |

Secrets for MongoDB, BetterAuth, SSLCommerz and Gemini live only on the server, except the BetterAuth and database values above, which this app needs because BetterAuth runs in the Next.js client.

## Packages used

From `package.json` dependencies:

| Package | Purpose |
| --- | --- |
| `@base-ui/react` | Headless UI primitives that the shadcn/ui components are built on |
| `@hookform/resolvers` | Connects zod schemas to react-hook-form |
| `@number-flow/react` | Animated total in the pre-order price summary |
| `better-auth` | Email/password and Google authentication, JWT plugin, MongoDB adapter |
| `class-variance-authority` | Variant-based styling for UI components |
| `cmdk` | Cmd+K command/search palette |
| `cn` | Merging Tailwind class names (re-exported from `src/lib/utils.ts`) |
| `lucide-react` | Icons |
| `mongodb` | MongoDB driver used by the BetterAuth adapter (`src/lib/auth.ts`) |
| `motion` | Component and scroll animations |
| `next` | Next.js framework (App Router) |
| `next-themes` | Light/dark theme provider |
| `react` | UI library |
| `react-dom` | React DOM renderer |
| `react-hook-form` | Form state and validation handling |
| `recharts` | Charts in the admin dashboard, through the shadcn chart component |
| `server-only` | Marks modules that must only run on the server (`src/lib/auth.ts`, `src/lib/session.ts`) |
| `sonner` | Toast notifications |
| `tw-animate-css` | Animation utilities for Tailwind CSS |
| `vaul` | Mobile drawer used by the pre-order form on small screens |
| `zod` | Schema validation for forms and API data |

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

## Design and photo credits

The approved UI design is in `design/` (open `design/index.html` in a browser).

Sample photographs in `public/images/` and `design/` are openly licensed images used for the design mockups and seed data; none of them show KrishiHaat's own farms or products. Sources and licences are listed in `design/CREDITS.md`.
