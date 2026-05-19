# Lash in Motion — Three Homepage Directions

A live, browser-rendered preview of three full homepage directions for **Lash in Motion**, a fictional Chicago motion studio. Each direction is a complete site (nav → hero → reel → work → case studies → studio → capabilities → process → contact → footer) with its own light/dark theme.

## Directions

| #  | Name                       | Mood                                       |
| -- | -------------------------- | ------------------------------------------ |
| 01 | Editorial Reel First       | Magazine-grade, serif display, warm        |
| 02 | Bauhaus Motion Grid        | Geometric, all-caps, strict 12-column      |
| 03 | Cinematic Minimal Studio   | Dark, immersive, film-poster typography    |

A pill selector at the bottom of the screen lets you switch between directions and toggle light/dark themes. Selection is persisted in `localStorage`.

## Stack

- Vanilla static site (no build step) — `index.html`, `shared.css`, four `.jsx` files
- React 18 + Babel Standalone via UMD CDN
- Google Fonts: Instrument Serif, Geist, Geist Mono, Archivo, JetBrains Mono, Bricolage Grotesque

## Run locally

```bash
npm run dev    # serves on http://localhost:5173
```

Any static server works — `python3 -m http.server`, `npx serve`, etc.

## Deploy

Deployed as a static site on Vercel. No build command required.
