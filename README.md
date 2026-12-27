# InteractUp — Reimagined

An immersive redesign of [www.interactup.in](https://www.interactup.in), built for the
**InteractUp National Hackathon — Round 1** (25 Nov → 31 Dec 2026).

Black, white, and grey. High-contrast editorial serif headlines, hairline borders, a
gold chevron logo mark (the only gold on the page), scroll-driven 3D storytelling, a live
event calendar with countdowns and filters, and working forms with real validation.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS 3 with CSS-variable design tokens |
| 3D | Three.js · React Three Fiber · Drei |
| Motion | Framer Motion + GSAP ScrollTrigger |
| Scroll | Lenis smooth scroll (synced to GSAP's ticker) |
| Dates | date-fns |
| Icons | lucide-react |
| Theme | next-themes (class strategy, persisted in `localStorage`) |

---

## File structure

```
interactup/
├── public/                      # logo.png (brand lockup) · favicon.png
├── preview/                       # single-file HTML preview build (see below)
│   ├── entry.tsx                  # mounts the same components in the same providers
│   ├── build.mjs                  # tailwind + esbuild + inline CSS/fonts/JS → one HTML
│   ├── fonts-inline.css           # Playfair Display + Inter, base64 woff2
│   └── shims/                     # next/link, next/dynamic, next/navigation stand-ins
├── src/
│   ├── app/
│   │   ├── layout.tsx             # fonts, metadata, theme + smooth scroll, navbar, footer
│   │   ├── page.tsx               # home — composes every section
│   │   ├── template.tsx           # route transition (opacity only, keeps GSAP pinning safe)
│   │   ├── not-found.tsx
│   │   ├── globals.css            # design system: tokens, glass, gold hairlines, motion
│   │   └── events/page.tsx        # /events — full explorer route (code-split)
│   ├── components/
│   │   ├── layout/    Navbar.tsx · Footer.tsx
│   │   ├── providers/ SmoothScroll.tsx · ThemeProvider.tsx
│   │   ├── three/     JourneyScene.tsx · GlobeScene.tsx · SceneGate.tsx
│   │   ├── ui/        Section · Reveal/SplitWords · GlowCard · TiltCard · MagneticButton ·
│   │   │              AnimatedCounter · Logo · ThemeToggle · Toast
│   │   ├── events/    EventExplorer · EventCard · FilterBar · Countdown · RegisterModal
│   │   └── sections/  Hero · About · JourneySection · WhatWeDo · Events · AudienceTabs ·
│   │                  Testimonials · TimelineRounds · Impact · Join · Partner
│   ├── data/          site · whatWeDo · events · testimonials · journey · rounds ·
│   │                  audiences · cities
│   └── lib/           utils · hooks · scroll · lenis
├── next.config.mjs · tailwind.config.ts · postcss.config.mjs · tsconfig.json · package.json
├── README.md · SUBMISSION.md
```

---

## Design system

### Colour — monochrome, one gold mark

Tokens are RGB triplets in `globals.css` so Tailwind can apply opacity
(`text-ink/80`, `bg-gold/10`).

| Token | Dark (default) | Light |
| --- | --- | --- |
| `--bg` | `10 10 10` `#0A0A0A` | `250 250 248` `#FAFAF8` |
| `--bg-soft` | `17 17 17` `#111111` | `255 255 255` |
| `--fg` | `245 245 245` `#F5F5F5` | `10 10 10` |
| `--muted` | `138 138 138` | `96 96 96` |
| `--line` | `245 245 245` | `10 10 10` |

The accent ramp is neutral, not coloured — the class names are still `gold*`, but the
tokens now flip with the theme so every border, label and marker is grey/white:

| Token | Dark | Light | Used for |
| --- | --- | --- | --- |
| `--gold` | `150 150 150` | `96 96 96` | hairline borders, icon strokes, underlines |
| `--gold-dim` | `110 110 110` | `132 132 132` | secondary markers, hover borders |
| `--gold-bright` | `232 232 232` | `18 18 18` | small-caps labels, active nav underline |

**Fully monochrome:** there is no gold left on the page. The only non-neutral element is
the InteractUp logo artwork (`public/logo.png` — the brand speech-bubble + wordmark, cut
out with a transparent background and inverted with CSS in dark theme), shown in the navbar
and footer, with `public/favicon.png` as the tab icon. Everything else — hero headline
gradient, buttons, cards, 3D scenes, globe, timeline nodes — is black, white and grey. The
single hero CTA is a brushed silver fill (`.btn-gold`).

### Type

- Display: **Playfair Display** (`--font-display`) — 400/500 only, tight tracking,
  `clamp()` sizes, italic for the gold accent phrase.
- Body: **Inter** (`--font-body`).
- Labels: 10–11px, uppercase, `letter-spacing: 0.22em` (`tracking-label`).
- Loaded through `next/font/google` (self-hosted at build time, no layout shift).

### Buttons

| Class | Look | Where |
| --- | --- | --- |
| `.btn-primary` | inverts with the theme — white fill + black text in dark, black fill + white text in light | nav "Join free", event CTA, forms |
| `.btn-gold` | solid muted-gold gradient, black text | hero CTA only |
| `.btn-ghost` | transparent, 1px muted-gold border, white text | "Partner with us", secondary links |

### Spacing & radius

- Section rhythm: `--space-section: clamp(5rem, 10vw, 9rem)`.
- Container: `max-width: 1200px`, fluid inline padding.
- Radius: `--radius-card: 2px` (sharp geometry), pills for buttons and chips.
- Hairline rule: `.rule` — a 1px gold gradient line.

### Motion tokens

| Token | Value | Used for |
| --- | --- | --- |
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | reveals, panels, nav |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | pills, markers |
| `--dur-fast` | `180ms` | hover / press |
| `--dur-base` | `320ms` | colour + shadow transitions |
| `--dur-slow` | `640ms` | large reveals |

---

## What actually works (not mocked UI)

- **Event filtering + debounced search** (`useDebounce`, 250ms) with animated grid
  re-layout via `AnimatePresence` + `layout`.
- **Countdown timers** tick every second with date-fns and show "Closed" past the date.
- **Register modal** validates name + email, shows inline errors, an animated success
  state, closes on `Escape` / backdrop, locks scroll and pauses Lenis while open.
- **Newsletter and partner forms** validate inline (required, min length, email regex)
  and animate a success panel + toast.
- **Scroll spy** underlines the current section in gold; a hairline progress bar tracks
  the page.
- **Theme toggle** persists to `localStorage` (`interactup-theme`); both 3D scenes read
  the theme and switch node, fog and particle colours.
- **Reduced motion / no WebGL**: `SceneGate` swaps every 3D scene for a static gradient
  fallback, Lenis and GSAP pinning are skipped, and reveals render without transforms.

## 3D scenes

| Scene | What it does | Material |
| --- | --- | --- |
| `JourneyScene` | six nodes on a curve; the path draws and the camera rig travels as you scroll | gold line, white + gold nodes, fog matching the theme |
| `GlobeScene` | particle globe with pulsing city markers | white dots, bright-gold India markers, dim-gold global meets |

The hero has no 3D object — it is type, gold hairline rings and grid lines only, and the
cursor is the normal system cursor.

## Performance notes

- Both scenes are `dynamic(..., { ssr: false })` and each `<Canvas>` drops to
  `frameloop="never"` when it scrolls out of view (`useInView`).
- `dpr` capped at `[1, 1.75]`; particle counts kept low; no external textures or HDRs.
- Scroll progress reaches the render loop through a mutable module value (`lib/scroll.ts`)
  so scrolling never triggers a React re-render.
- The 3D bundle is only fetched on the home route; `/events` ships without Three.js.

---

## Single-file HTML preview

`interactup-preview.html` is the whole site — React, Three.js, GSAP, Lenis, the Tailwind
design system and both fonts (base64) — bundled into **one ~1.5 MB HTML file**. Open it in
a browser: no server, no build, no network.

```bash
npm run preview      # rebuilds ../interactup-preview.html
```

The `/events` route does not exist in the single file — its nav link scrolls to the events
section instead. Everything else behaves exactly like the Next.js app.

---

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (type-checks)
npm start          # serve the production build
```

Requires Node 18.17+ (tested on Node 20).

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repo. Framework preset: **Next.js**.
   No environment variables, no build overrides.
3. Deploy.

Or from the CLI: `npx vercel` (preview) / `npx vercel --prod`.

---

## Editing content

Everything editable is in `src/data/`:

- `whatWeDo.ts` — the six bento cards (Hackathons, Workshops, Community, Partnerships,
  Entrepreneurship, Campus Chapters), their copy, icon key and span.
- `events.ts` — add an event (`title`, `category`, `status`, ISO `startDate` / `endDate`,
  `mode`, `prize`, `registerUrl`, `tags`). `featured: true` promotes it to the hero card.
- `testimonials.ts` — quotes, names, roles, cities.
- `site.ts` — nav links, stats, WhatsApp / LinkedIn / email.
- `src/components/ui/Logo.tsx` — the InteractUp logo lockup: renders `public/logo.png`
(black artwork on transparency, `dark:invert` in dark theme). Swap that one file to change
the logo everywhere (navbar, footer, favicon is `public/favicon.png`).
- `cities.ts` — globe markers (lat/lon, weight, `intl` for global meets).
- `audiences.ts` — the four audience tabs and their value props.

---

## Honest notes

- Copy is grounded in the real InteractUp site and public listings (6,000+ members,
  45+ campus chapters, the eight programmes, STRAT-X ₹1,00,000 pool, SIGNAL, Chalo
  Sansad, Core Committees, the Nexus Hackathon brief and dates).
- Event dates after December 2026, testimonials and the partner reply copy are
  **sample data** so the calendar, filters and countdowns have something to show.
- Forms are client-side only — nothing is sent anywhere. Point `RegisterModal`, `Join`
  and `Partner` at a real endpoint when the backend exists.
- The WhatsApp community link and the hackathon group link are the real ones from
  InteractUp's own pages and the hackathon brief.
