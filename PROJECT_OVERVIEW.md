# Bulacan Plumbing & Home Repair — Project Overview

A clean, trustworthy, mobile-first website focused on driving **calls** and **messages**. Built with **TanStack Start (v1) + React 19 + TypeScript + Vite 7 + Tailwind v4**. No database required — static content lives in `src/data/`.

---

## 1. Business Info (single source of truth: `src/data/siteConfig.ts`)

- **Name:** Bulacan Plumbing & Home Repair (BPHR)
- **Tagline:** Trusted plumbing and home repair services in Bulacan & NCR
- **Phone:** 0977 481 2906 (`+639774812906`)
- **Hours:** Mon – Sat, 7:00 AM – 7:00 PM
- **Base:** Bulacan — **Serves:** Bulacan + NCR (Quezon City, Caloocan, Valenzuela, Makati, Taguig, Pasig, Mandaluyong, San Juan, Marikina, Parañaque, Muntinlupa, Las Piñas, Manila, Malabon, Navotas, plus Malolos, Meycauayan, San Jose del Monte, Marilao, Bocaue, Balagtas, Guiguinto, Plaridel, Pulilan, Baliuag, Sta. Maria, Hagonoy)

---

## 2. Tech Stack

| Layer | Tech |
|---|---|
| Framework | TanStack Start v1 (file-based routing in `src/routes/`) |
| UI | React 19 + TypeScript (strict) |
| Build | Vite 7 |
| Styling | Tailwind CSS v4 (tokens in `src/styles.css`) |
| Components | shadcn/ui primitives + custom |
| Icons | lucide-react |
| Data fetching | TanStack Query (configured, not actively used yet) |
| Analytics | Google Analytics 4 (gtag) — pluggable via `siteConfig.gaMeasurementId` |

---

## 3. Folder Structure

```
src/
├── assets/gallery/      # Real job photos (.asset.json CDN refs)
├── components/
│   ├── layout/          # Header, Footer, StickyCallBar
│   ├── sections/        # Hero, ServicesSummary, WhyChooseUs, ServiceArea,
│   │                    # Testimonials, GalleryTeaser, ContactCTA
│   └── ui/              # CallButton, MessageButton, ServiceCard,
│                        # CategoryBlock, TestimonialCard, ContactForm,
│                        # SectionHeading, Lightbox, shadcn primitives
├── data/                # siteConfig.ts, services.ts, testimonials.ts, gallery.ts
├── pages/               # Home, Services, Gallery, About, Contact
├── layouts/             # MainLayout (Header + Outlet + Footer + StickyCallBar)
├── routes/              # TanStack route files (thin wrappers around pages)
├── utils/               # phone.ts, analytics.ts, cn.ts
└── styles.css           # Tailwind v4 tokens & globals
```

---

## 4. Routes

| Route | Purpose |
|---|---|
| `/` | Home — conversion-focused (hero, services, why us, areas, testimonials, gallery teaser, contact CTA) |
| `/services` | Full categorized service list |
| `/gallery` | Real job photos with lightbox |
| `/about` | Story, experience, area, trust badges |
| `/contact` | Tap-to-call, SMS, email, mailto form, hours |

Each route file sets its own `head()` for unique SEO title + meta description (Bulacan & NCR keywords).

---

## 5. Service Categories (`src/data/services.ts`)

1. **Plumbing & Water Systems** — plumbing, water/sanitary lines, leak tracing, overflow repair, tanggal bara, floor drain
2. **Fixtures & Repairs** — shower/faucet/gripo, bowl, lababo
3. **Water Pump & Heater** — install / repair
4. **Renovation & Construction** — extensions, masonry, tile works, plastering, flooring
5. **Finishing & Carpentry** — carpentry, cabinet, ceiling, painting
6. **Electrical** — repair and installation

PH/EN mix terminology preserved ("tanggal bara", "gripo", "lababo").

---

## 6. Design System

- **Feel:** professional, calm, reliable — real local trades business.
- **Color:** deep navy/steel-blue primary (trust), warm amber accent for CTAs.
- **Typography:** Plus Jakarta Sans (headings) + Inter (body), via Google Fonts `<link>`.
- **Spacing:** wide section padding, max-width ~1100px container.
- **Imagery:** real-job photos (5 user-uploaded) — rounded corners, subtle shadows.
- **Motion:** minimal — hover/focus states only.

All colors/shadows are semantic tokens in `src/styles.css` — no hardcoded hex in components.

---

## 7. Conversion Mechanics

- **Sticky mobile call bar** — visible on every page, Call + SMS buttons.
- **Responsive Contact button (`CallButton`):**
  - **Mobile:** direct `tel:` link → opens phone dialer
  - **Desktop:** opens a modal with Call / SMS / Email options
- All CTAs use real links (`tel:`, `sms:`, `mailto:`, `m.me`) — no fake buttons.
- Tap targets ≥ 48px.
- Phone number in: header (desktop), hero, every section CTA, footer, sticky bar.

---

## 8. Analytics / Call Tracking

- `src/utils/analytics.ts` — `trackContact(channel, source)` helper.
- Fires `contact_click` for all channels; `generate_lead` for phone calls.
- GA4 script injected in `__root.tsx` **only when** `siteConfig.gaMeasurementId` is set.
- To enable: paste your GA4 ID (e.g. `G-XXXXXXXXXX`) into `siteConfig.ts`.

---

## 9. Status

### ✅ Done

- TanStack Start foundation, file-based routes, per-route SEO `head()`
- Design tokens, Plus Jakarta Sans + Inter fonts, semantic color system
- Header (desktop nav + mobile hamburger) with responsive contact CTA
- Footer with full contact info + service areas
- Sticky mobile call bar (Call + SMS) on every page
- **Home page:** Hero, Services Summary, Why Choose Us, Service Area, Testimonials, Gallery Teaser, Contact CTA
- **Services page:** intro + 6 categorized blocks + bottom CTA
- **Gallery page:** 5 real user photos with lightbox viewer
- **About page:** story, values, area, trust badges
- **Contact page:** big call button, SMS/Messenger/email, mailto form, hours
- Bulacan + NCR copy across all surfaces (tagline, hero, SEO, footer)
- Responsive Contact button — `tel:` on mobile, modal on desktop
- Modal includes Call / SMS / Email (and Messenger when configured)
- GA4 call-tracking utility wired into all CTAs (CallButton, MessageButton, StickyCallBar)
- 5 uploaded job photos managed via `.asset.json` for easy CDN swaps

### ⏳ Not done yet / TODO

- Replace placeholder **email** in `siteConfig.ts` (`contact@example.com`)
- Replace placeholder **Messenger URL** (`https://m.me/yourpage`) — modal hides the Messenger row until set
- Paste real **GA4 Measurement ID** into `siteConfig.gaMeasurementId` to activate tracking
- Replace placeholder **testimonials** with real customer quotes (`src/data/testimonials.ts`)
- Optional: add **Before/After** image pairs to gallery
- Optional: connect Lovable Cloud later for a real contact form backend (currently `mailto:`)
- Optional: add Meta Pixel / extra tracking providers (analytics util is provider-agnostic)
- Optional: focus trap for mobile nav menu and lightbox (modal already traps focus via Radix Dialog)
- Add a real OG share image per route

### ❌ Out of scope (intentionally)

- No database / auth / CMS
- No booking system or live chat widget
- No animations library
- No backend — contact form uses `mailto:`

---

## 10. How to Update Common Things

| Want to change… | Edit… |
|---|---|
| Phone, email, hours, areas, GA ID | `src/data/siteConfig.ts` |
| Services list | `src/data/services.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Gallery photos | upload, add `.asset.json` under `src/assets/gallery/`, update `src/data/gallery.ts` |
| Colors / fonts | `src/styles.css` (tokens) |
| Page SEO title/desc | the matching file in `src/routes/` |

---

## 11. Local Dev

```bash
bun install
bun run dev      # vite dev server on :8080
bun run build    # production build
```
