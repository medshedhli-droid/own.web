# Mohamed Samir Hedhli — Portfolio

A personal portfolio for Mohamed Samir Hedhli, Electrical Engineer (Automation ·
Robotics · Embedded Systems · AI). Designed as a **robotics control-room /
operator console**: telemetry readouts, a boot sequence, HUD framing, and a live
system-architecture schematic of the "Hey Mimi" assistant robot.

Built with **Next.js 16** (App Router, Turbopack) + **Tailwind CSS v4** +
**TypeScript**. Fully static — no backend.

## Run locally

```bash
npm install      # first time only
npm run dev      # http://localhost:3000
```

## Build for production

```bash
npm run build
npm run start
```

## Deploy (free options)

The site is statically prerendered, so it hosts anywhere:

- **Vercel** — `npx vercel` (zero-config for Next.js), or push to GitHub and import.
- **Netlify** — connect the repo; build command `npm run build`.

## Editing your content

All text lives in one file — **`src/lib/content.ts`**. Change your profile,
projects, skills, languages, or contact details there; nothing else needs
touching. Your photo is `public/samir.png`.

## Design tokens

Colors and fonts are defined in **`src/app/globals.css`** under `@theme`:

- `--color-amber` `#FFB23E` — the signature signal accent
- `--color-cyan` `#4DD6E8` — live-data accent (used sparingly)
- `--color-ok` `#41D693` — "online / verified" status
- Fonts: Space Grotesk (display), IBM Plex Mono (data/labels), Inter (body)

## Accessibility / quality floor

- Keyboard focus rings, `aria-label`s on icon links, descriptive image alt text
- `prefers-reduced-motion` disables the boot sequence, scroll animations, and the
  oscilloscope
- Responsive at 375 / 768 / 1024 / 1440px with no horizontal scroll
- Phone / email / links are shown openly per the owner's request
