# Afterglow — Landing Page

A premium, editorial-style landing page for Afterglow, a fictional memory-keeping app.

## Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- lucide-react (icons)
- Google Fonts: Fraunces (display) + Inter (body), loaded via `next/font`
- Remote imagery from Unsplash (no local image files needed)

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build for production

```bash
npm run build
npm run start
```

## Structure

```
app/
  layout.tsx        Root layout, fonts, metadata
  page.tsx           Assembles all sections
  globals.css        Tailwind base + reveal/animation primitives
components/
  Navbar.tsx
  Hero.tsx
  Problem.tsx
  UseCases.tsx
  Showcase.tsx
  Statement.tsx
  HowItWorks.tsx
  FinalCTA.tsx
  Footer.tsx
  Reveal.tsx         Scroll-triggered fade/slide-up wrapper (IntersectionObserver)
```

## Notes

- All imagery is loaded from `images.unsplash.com` at request time — an internet
  connection is required to see the photography when running the app.
- Motion respects `prefers-reduced-motion`.
- Colors, type scale and spacing are defined as Tailwind theme tokens in
  `tailwind.config.ts` (see `paper`, `ink`, `ember`, `clay`).
