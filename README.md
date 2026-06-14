# Ai Studio — Animated Landing Page

A dark, red-and-black animated landing page built with React (Vite), Tailwind CSS,
and GSAP + ScrollTrigger. Includes a Supabase client stub for future backend wiring.

## Stack

- **React 18** via Vite
- **Tailwind CSS** (custom `ink` / `crimson` theme)
- **GSAP 3** + `ScrollTrigger` for all scroll-driven animation
- **@supabase/supabase-js** (stub client in `src/lib/supabaseClient.js`)

## Project structure

```
ai-studio/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── .env.example
├── public/
│   ├── favicon.svg
│   ├── 53255.jpg   (spaceship — Warp Speed section)
│   ├── 53256.jpg   (red planet — Warp Speed section)
│   ├── 53257.jpg   (visor portrait — Hero + Team sections)
│   └── 53259.jpg   (jellyfish — AI Sprint section)
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── lib/
    │   └── supabaseClient.js
    └── components/
        ├── Navbar.jsx       — animated "Ai Studio" logo (ship lands on the i's dot)
        ├── HeroSection.jsx  — parallax visor + floating 150+/98% cards
        ├── AISprint.jsx     — drifting jellyfish bg + 3D flip-in stat cards
        ├── WarpSpeed.jsx    — pinned horizontal scroll: ship → planet
        ├── TeamSection.jsx  — portrait + animated circular counters
        └── Footer.jsx        — CTA + infinite marquee ribbon
```

## Getting started (Termux / local)

```bash
# 1. Unzip into your project folder, then:
cd ai-studio

# 2. Install dependencies
npm install

# 3. Run the dev server
npm run dev

# 4. Build for production
npm run build
npm run preview
```

> If `npm install` is slow on Termux, try `npm install --no-audit --no-fund`.

## Supabase

`src/lib/supabaseClient.js` exports a ready-to-use `supabase` client. Copy
`.env.example` to `.env` and fill in your project URL + anon key:

```bash
cp .env.example .env
```

Nothing currently calls Supabase — it's wired up and ready for forms,
auth, or content fetching whenever you need it.

## Notes on the animations

- **Navbar**: the "Ai Studio" wordmark is a single hand-built SVG. A small
  red ship loops along a path from the apex of the "A" to a pulsing
  landing-pad ring that doubles as the dot of the "i".
- **Hero**: the visor portrait scales/translates on scroll for a parallax
  feel; the two stat cards float continuously via `gsap.to(..., { yoyo: true, repeat: -1 })`.
- **AI Sprint**: the jellyfish background drifts upward on scroll (`yPercent`
  scrub), while the three stat cards flip in on the X axis as they enter
  the viewport.
- **Warp Speed**: the section is pinned with `ScrollTrigger`; a single
  scrubbed timeline slides a 200vw track, flies the ship in from off-screen,
  fires a few "warp streak" lines, then cross-fades/zooms into the planet.
- **Team**: counters animate from 0 → target using a tweened proxy object,
  paired with an SVG ring whose `stroke-dashoffset` animates in sync.
- **Footer**: a duplicated marquee string is translated by `-50%` on an
  infinite linear loop (`animate-marquee` in `tailwind.config.js`).

All scroll animations respect `prefers-reduced-motion` via the global rule
in `src/index.css`.
