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

## Avatar

`public/avatar.jpg` is a 512×512 square crop. The full-resolution original lives in
`design-assets/` — gitignored, since it's ~10MB and anything in `/public` is served
publicly. To re-crop, adjust the offsets and re-run the crop against the original.

`profile.avatar` in `content/site.ts` points at it; set it to `null` to fall back to
the initials circle. The avatar floats on a 4s loop, which pauses under
`prefers-reduced-motion`.

## Deploy

Push to GitHub, import the repo on Vercel. No env vars needed.
