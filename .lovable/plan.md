
# Plumbing & Home Repair Website — Foundation Plan

A clean, trustworthy, mobile-first React site focused on driving **calls** and **messages**. No database. Static content lives in `src/data` so you can update services, photos, and testimonials without touching components.

> Note on stack: this project uses **TanStack Start** with file-based routing in `src/routes/`. To honor your requested mental model, we'll mirror your `src/pages` structure as thin page components and have each `src/routes/*.tsx` file import its matching page. That keeps your folder convention while staying compatible with the framework.

---

## 1. Folder Structure

```text
src/
├── assets/            # logos, hero image, gallery photos, icons
│   ├── logo.svg
│   ├── hero.jpg
│   └── gallery/
├── components/
│   ├── layout/        # Header, Footer, MobileNav, CallBar (sticky call button)
│   ├── sections/      # Hero, ServicesSummary, WhyChooseUs, ServiceArea,
│   │                  # Testimonials, ContactCTA, GalleryGrid
│   └── ui/            # ServiceCard, TestimonialCard, SectionHeading,
│                      # ContactForm, CategoryBlock, BeforeAfter
├── pages/             # Home, Services, Gallery, About, Contact
├── layouts/           # MainLayout (Header + <Outlet/> + Footer + sticky CallBar)
├── data/              # services.ts, testimonials.ts, gallery.ts, siteConfig.ts
├── hooks/             # useScrollHeader, useMediaQuery (added only if needed)
├── utils/             # phone.ts (tel/sms/messenger link helpers), cn.ts
├── styles/            # tokens.css (colors, spacing, typography), globals.css
└── routes/            # TanStack route files (one per page, import from src/pages)
```

**Single source of truth for content:** `src/data/siteConfig.ts` holds business name, phone `09774812906`, email placeholder, service areas, social links. Every component reads from here.

---

## 2. Page Flow & Routing

| Route       | Page Component | Purpose                                  |
|-------------|----------------|------------------------------------------|
| `/`         | Home           | Convert visitors into calls/messages     |
| `/services` | Services       | Full categorized service list            |
| `/gallery`  | Gallery        | Proof of work, before/after              |
| `/about`    | About          | Trust: who we are, experience, area      |
| `/contact`  | Contact        | Call, message, email, hours, location    |

Shared chrome (Header, Footer, sticky **Call Now** bar on mobile) lives in `MainLayout`. Each route renders inside it.

---

## 3. Section Order per Page

### Home (conversion-focused)
1. **Hero** — headline, sub-headline, primary **Call 0977 481 2906**, secondary **Message on Messenger/SMS**
2. **Services Summary** — 6–8 top services as icon cards → link to `/services`
3. **Why Choose Us** — 3–4 trust points (licensed/experienced, fast response, fair pricing, local Bulacan)
4. **Service Area** — Bulacan towns covered (simple list/map placeholder)
5. **Testimonials** — 3 customer quotes
6. **Gallery Teaser** — 4 photos → link to `/gallery`
7. **Contact CTA** — large call button + short form + hours

### Services
- Intro line + **Call** button
- Categorized blocks (see §4)
- Bottom CTA: "Don't see your problem? Call us."

### Gallery
- Filter chips by category (Plumbing / Renovation / Electrical)
- Responsive photo grid + a few **Before / After** pairs
- CTA at the bottom

### About
- Short story, years of experience, values
- Service area
- Trust badges (on-time, warranty on workmanship, etc.)
- CTA

### Contact
- Big tap-to-call button
- SMS / Messenger / Email buttons
- Simple contact form (mailto for now — no backend)
- Business hours + service area

---

## 4. Service Categories (drives `src/data/services.ts`)

1. **Plumbing & Water Systems** — plumbing, water line & sanitary line, water leak tracing, overflow repair, tanggal bara, floor drain
2. **Fixtures & Repairs** — shower/faucet/gripo repair, bowl repair, lababo repair
3. **Water Pump & Heater** — pump install/repair, water heater install
4. **Renovation & Construction** — house extension, masonry, tile works, plastering, flooring
5. **Finishing & Carpentry** — carpentry, cabinet, ceiling, painting & repainting
6. **Electrical** — electrician repair and installation

Each service entry: `{ id, name, category, shortDescription, icon }`.

---

## 5. Reusable Components

- **Layout:** `Header`, `Footer`, `MobileNav`, `StickyCallBar` (mobile only)
- **Sections:** `Hero`, `ServicesSummary`, `WhyChooseUs`, `ServiceArea`, `Testimonials`, `GalleryTeaser`, `ContactCTA`
- **UI:** `ServiceCard`, `CategoryBlock`, `TestimonialCard`, `BeforeAfter`, `SectionHeading`, `ContactForm`, `CallButton`, `MessageButton`

`CallButton` and `MessageButton` use `utils/phone.ts` to build `tel:`, `sms:`, and `m.me` links from `siteConfig`.

---

## 6. Design Direction (AI-chosen, kept simple)

- **Feel:** professional, calm, reliable — like a real local trades business, not a flashy SaaS.
- **Color:** deep navy/steel-blue as primary (trust), warm amber accent for CTAs (visibility), neutral off-white background. Tokens in `src/styles/tokens.css`.
- **Typography:** one strong sans-serif for headings (e.g. Plus Jakarta Sans or Manrope), neutral sans for body (Inter alternative). Generous line height.
- **Spacing:** wide section padding, mobile-first, max-width container ~1100px.
- **Imagery:** real-job photos > stock. Rounded corners, subtle shadows, no heavy gradients.
- **Motion:** none beyond simple hover/focus states.

---

## 7. Mobile-First & Conversion Rules

- Sticky **Call 0977 481 2906** bar on mobile, visible on every page.
- Tap targets ≥ 44px.
- Phone number appears in: header (desktop), hero, every section CTA, footer, sticky bar.
- All CTAs are real links (`tel:`, `sms:`, `mailto:`, `m.me`) — no fake buttons.

---

## 8. Recommended Build Order

1. **Foundation:** folders, `siteConfig.ts`, design tokens in `src/styles`, `MainLayout`, routes wiring.
2. **Shared chrome:** `Header`, `Footer`, `StickyCallBar`, `CallButton`.
3. **Data files:** `services.ts`, `testimonials.ts`, `gallery.ts` (placeholder content).
4. **Home page** sections in order above.
5. **Services page** with categorized blocks.
6. **Gallery page** with grid + before/after.
7. **About page**.
8. **Contact page** with form (mailto) + all contact methods.
9. **Polish pass:** responsiveness, accessibility (alt text, focus states, semantic headings), SEO meta per route, performance (image sizing, lazy loading).

---

## 9. What's Intentionally Out of Scope (for now)

- No database, no auth, no CMS.
- No booking system, no live chat widget.
- No animations library.
- Email form uses `mailto:` until you decide to add a backend.

---

## Technical Notes

- TanStack Start file-based routing: each `src/routes/<page>.tsx` is a thin file that sets `head()` metadata and renders the matching component from `src/pages/`.
- `__root.tsx` stays minimal; `MainLayout` wraps page content via `<Outlet />`.
- Per-route `head()` gives each page its own title/description/OG tags for SEO and sharing.
- Tailwind v4 tokens defined in `src/styles.css` (existing file) — `src/styles/tokens.css` is an additional file for brand-specific variables imported from `styles.css`.
- All copy (PH/EN mix like "tanggal bara", "gripo", "lababo") preserved in `services.ts` so it's editable in one place.

Approve this and I'll build the foundation in the order above.
