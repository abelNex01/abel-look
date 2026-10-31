# Abel Look

A luxury bridal hair and makeup atelier based in Calgary, Alberta — available worldwide. This repository contains the studio's editorial marketing site: cinematic imagery, a warm paper-and-ink palette, considered serif typography, and a quiet, three-step inquiry experience.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Cinematic hero, seasonal lookbook, studio philosophy, editorial strip, client notes, closing invitation |
| `/pricing` | Open collection with transparent pricing, inclusions, house additions, and direct `Quick book` links |
| `/faq` | Category-filtered editorial accordion and a direct studio inquiry card |
| `/appointment` | Three-step private inquiry form with service preselection, validation, and confirmation actions |
| `/book` | Alias for `/appointment` |
| `*` | Minimal editorial 404 |

Deep links are supported across the site: `/pricing?service=habesha` scrolls to the Habesha collection, and `/appointment?service=full-bridal` preselects the service and event type.

## Design System

- **Palette** — paper `#FAFAF8`, sand `#F5F3EF`, ink `#111110`, with hairline `ink/10` borders and muted ink text.
- **Typography** — Cormorant Garamond for display, Plus Jakarta Sans for body and micro-labels with `0.2em`–`0.35em` tracking.
- **Surfaces** — arched and softly rounded image frames, generous whitespace, fine rules, and a subtle paper grain.
- **Motion** — lightweight `IntersectionObserver` reveals, page fades, and a footer marquee. No animation or smooth-scroll libraries.
- **Imagery** — curated Unsplash photography requested at responsive widths with `auto=format&fit=crop&q=80`, plus per-image focal points for consistent crops.
- **Responsive** — mobile-first layouts verified at 320, 390, 768, 1024, and 1440 px.

## Tech Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS 3
- Wouter 3 for client-side routing
- Lucide React for line icons
- Google Fonts: Cormorant Garamond and Plus Jakarta Sans

There is no global state library. Navigation, search, the booking form, and the confirmation modal are local React state; the clipboard action includes a fallback for browsers without the async Clipboard API.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

### Scripts

```bash
npm run dev        # Vite development server
npm run typecheck  # TypeScript, no emit
npm run build      # Production build to dist/
npm run preview    # Preview the production build
```

## Project Structure

```text
src/
  App.tsx                 Route table and global layout
  index.css               Design tokens, base styles, reveal and frame utilities
  components/
    Navbar.tsx            Editorial navigation, mobile menu, search trigger
    Footer.tsx            Private list, link columns, oversized wordmark
    SearchDialog.tsx      Keyboard-accessible site search
    PageIntro.tsx         Shared interior page masthead
    EditorialImage.tsx    Responsive Unsplash image with focal point
    Reveal.tsx            IntersectionObserver reveal wrapper
    ScrollManager.tsx     Path, hash, and history scroll handling
  data/site.ts            Packages, reviews, FAQs, navigation, contact, search index
  lib/images.ts           Curated image IDs and srcset helpers
  lib/utils.ts            Class, date, and formatting helpers
  pages/                  Home, Pricing, Faq, Appointment, NotFound
```

### Editing Content

- **Packages, reviews, FAQs, contact links** — `src/data/site.ts`
- **Photography** — image IDs in `src/lib/images.ts`; focal points live beside their content in `src/data/site.ts`
- **Colors, type, motion** — `src/index.css` and `tailwind.config.ts`
- **Metadata and social preview** — `index.html`

## Deployment

The site builds to `dist/` and deploys as a static SPA. On Netlify:

1. Connect the repository.
2. Set **Build command** to `npm run build`.
3. Set **Publish directory** to `dist`.
4. Deploy. `public/_redirects` rewrites all routes to `index.html` so refreshes and deep links resolve correctly.

## Quality Checklist

Before shipping:

- `npm run typecheck` and `npm run build` complete without errors.
- All routes render without console errors at 320, 390, 768, 1024, and 1440 px.
- Search, mobile navigation, footer hash links, pricing deep links, and `/book` work.
- The inquiry form validates each step, preserves state when the confirmation modal closes, and produces working WhatsApp and Instagram actions.
- FAQ filters and accordion states behave correctly.
- The private-list form accepts and rejects email addresses with clear feedback.

## License

Proprietary. All visual assets, copy, and code are owned by Abel Look.
# abel-look
