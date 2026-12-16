# KrishiHaat UI design v1 (for approval)

Open `index.html` (the design board) to see every screen. This file records the decisions behind it.

## Idea

A harvest that has not been picked yet is the product. The pages keep the field in view while the
facts scroll beside it ("split stage"): the home hero and the batch page hold one large photograph
still, and the reading column carries price, kilos left and harvest date. The extra home section is a
**harvest calendar** (crops by Bengali and English month), and "How it works" is printed as an
**order slip**. Payment results reuse the same slip as a receipt.

Deliberately different from the course demo: photography instead of illustration, square corners
instead of pills, olive on bone instead of forest green with mango yellow, a light high-contrast
serif instead of a heavy soft serif, and a calendar instead of a crop grid.

## Tokens (become the Tailwind v4 `@theme`)

| Role | Value |
| --- | --- |
| Ground (bone) | `#ecebe7` |
| Raised (paper) | `#f6f5f1` |
| Recessed (sunk / sunk-2) | `#e2e0d9` / `#d5d2c9` |
| Ink and action (olive) | `#38450f` |
| Deep olive (footer, sold out, pressed) | `#222a08` |
| Muted ink | `#59633a` (5.4:1 on bone) |
| Focus ring | `#8a9a3c` |
| Radius | 0 everywhere; avatars are the only circles |
| Shadows | none at rest; one float shadow for menus, dialogs, toasts, sheets |
| Display / headings | Boska 400/500 (Fontshare, self-hosted with `next/font/local`) |
| Text / UI / numbers | Instrument Sans (Google, `next/font/google`), tabular figures for money and kg |
| Bangla and ৳ | Hind Siliguri fallback |
| Type steps | 13 · 16 · 20 · 40 · 76 px (phone 44) |
| Space | 4-based: 4 8 12 16 24 32 48 64 96 144; page margin 32 / 24 / 16 |

Status colours are fixed across all dashboards: open (olive tint), pending/unpaid (sand),
confirmed/paid/VALID (green), dispatched (slate blue), delivered (solid olive), cancelled/failed
(brick), refund pending (amber), CANCELLED payment (grey), sold out (deep olive).

## Library choices (checked with the `pick-ui-library` skill)

| Need | Pick | Why |
| --- | --- | --- |
| Component foundation | **shadcn/ui on Base UI** | Assignment allows shadcn; Base UI is the skill's pick for accessible primitives and shadcn's current default for new projects. One primitive family only, no Radix mix. |
| Toasts | **Sonner** | Required toasts for every action; restyled to the paper/float look. |
| Bottom sheets (filters, pre-order on phones) | **Base UI Drawer** (via shadcn), not Vaul | The skill (by Vaul's author) now recommends Base UI Drawer; it also keeps us on one primitive family. Needs your OK since your brief named Vaul. |
| Command menu | **cmdk** | Dashboard ⌘K: jump to pages, search batches and orders. |
| Animated numbers | **NumberFlow** | Live price summary while typing kg, dashboard stats. |
| Animation | **Motion** | Required by the assignment: hero entrance, card scroll-reveal and hover, sheet transitions. CSS for simple hovers. |
| Chart | **Recharts** | Admin "revenue by crop category" bar chart. |
| Class names / variants | **clsx + cva** (shadcn's `cn`) | Button, badge and status variants. |
| Forms | react-hook-form + zod | Shared rules on client and server (quantity, password, batch form). |

From the visual libraries (Magic UI, Aceternity, 21st.dev and the rest) I am taking nothing for now:
their glows, gradients and floating effects fight this direction. If you want one accent piece, the
safest fit is Magic UI's NumberTicker-style counters, which NumberFlow already covers.

## AI features (Gemini, server side only)

1. **Harvest assistant** (buyer, navbar page `/assistant`): answers with real open batches from the database.
2. **Write with AI** on Add batch (operator): drafts the batch description from crop, district and keywords.

## Component folders (Next.js client)

`src/components/` → `ui/` (shadcn) · `layout/` (Navbar, Footer, Sidebar, Topbar) · `home/` (Hero, OpenBatches,
HowItWorksSlip, HarvestCalendar, FarmerCta) · `batches/` (BatchCard, BatchGrid, BatchFilters, Pagination) ·
`auth/` · `dashboard/` (StatsBand, DataTable, StatusBadge, RevenueChart) · `buyer/` · `operator/` · `admin/` ·
`payments/` (Receipt) · `ai/` (AssistantChat, AiDescriptionButton) · `shared/` (EmptyState, LoadingState, ConfirmDialog).

## Sample content to replace

All names, farms, prices, kilos and transaction IDs are sample data for the mockups. Photos are
openly licensed pictures of Bangladeshi crops and farming (see `CREDITS.md`), used as batch images
in seed data until operators upload their own.
