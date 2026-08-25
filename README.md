# Brookhaven Links

A modern, award-style marketing website for the fictional Brookhaven Links
golf club (Est. 1962 · Par 72 · 18 holes), built with Next.js App Router.

## Tech Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** — design tokens for the blue / brown / cream brand palette
- **Framer Motion** — scroll reveals, staggered headline, pinned horizontal
  scroll, animated counters, page transitions
- **Lenis** — smooth scrolling (disabled automatically for
  `prefers-reduced-motion`)
- **next/font** — self-hosted Poppins
- **next/image** — optimized Unsplash imagery

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Project Structure

```
app/
  layout.tsx            Root layout: fonts, navbar, footer, providers
  page.tsx               Home page (assembles all home sections)
  globals.css             CSS variables, base styles, cursor/grain styles
  the-course/page.tsx     Hole-by-hole course detail page
  membership/page.tsx     Membership tiers
  gallery/page.tsx        Full gallery with lightbox
  contact/page.tsx        Contact form + info

components/
  layout/                 Navbar, Footer, PageHero
  home/                   Hero, Intro, CourseShowcase, StatsStrip,
                          MembershipTeaser, Gallery, Testimonials, CtaBanner
  ui/                     Button, SectionHeading, AnimatedReveal,
                          StatCounter, CourseCard, MembershipCard,
                          TestimonialCard, MagneticButton
  providers/              SmoothScrollProvider (Lenis), CustomCursor,
                          PageTransition (Framer Motion route transitions)
  gallery/                LightboxGallery (client component)
  contact/                ContactForm (client component)

lib/
  data.ts                 Placeholder content for Brookhaven Links
  fonts.ts                next/font Poppins config
  utils.ts                cn() classname helper
```

## Design Tokens

Defined in `tailwind.config.ts` and mirrored as CSS variables in
`app/globals.css`:

| Token | Hex | Use |
|---|---|---|
| `blue` | `#1B3A5B` | Primary — structure, headings, dark sections |
| `brown` | `#8B5E3C` | Accent — buttons, underlines, hover states |
| `cream` | `#FAF8F4` | Canvas — dominant background |

Each has a full 50–900 tint/shade scale (`bg-blue-900`, `text-brown-200`,
etc.) for hierarchy.

## Accessibility & Motion

- Semantic HTML landmarks, alt text on all imagery, visible focus states.
- All scroll/reveal animations respect `prefers-reduced-motion`: Lenis smooth
  scroll is skipped, and CSS shortens animation/transition durations to
  near-zero via a global media query in `globals.css`.
- The custom cursor is disabled on coarse-pointer (touch) devices.

## Notes

- Images are placeholder photography from Unsplash, loaded through
  `next/image` with `images.remotePatterns` configured for
  `images.unsplash.com` in `next.config.mjs`.
- Copy is realistic placeholder content for the fictional Brookhaven Links.
