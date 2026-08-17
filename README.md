# Yara Ghadeer — Portfolio

Next.js (App Router) + Tailwind CSS. Single scrolling homepage; case study pages get added later.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Editing content

All copy lives in [`content/site.ts`](content/site.ts) — headline, cards, case studies, links.
Layout lives in `components/`, one file per section. Editing text should never mean touching layout.

Things marked as placeholders today:

- **Resume link** — `profile.resume` in `content/site.ts` (currently `#`)
- **Avatar** — initials circle in `components/Avatar.tsx`; swap for a photo in `/public`
- **Case studies** — Msool / Banzeeni / WatPay all link to `#`; descriptions and mockup
  images are placeholders. Case study pages go in `app/<slug>/page.tsx`.
- **Mockup images** — grey blocks (`MockupPlaceholder` in `components/HowIWork.tsx`)

## Design tokens

Defined in [`tailwind.config.ts`](tailwind.config.ts):

| Token | Value | Use |
| --- | --- | --- |
| `canvas` | `#F5F5F6` | page background |
| `ink` | `#0F0F0F` | text, pill buttons |
| `card` | `#111111` | black cards |
| `muted` | `#9A9A9E` | grey emphasis text, labels |
| `line` | `#E3E3E5` | footer divider |

Radii: `rounded-card` (32px) for cards, `rounded-hero` (40px) for the hero.
Type: Poppins, loaded via `next/font`.

## Deploy

Push to GitHub, import the repo on Vercel. No env vars needed.
