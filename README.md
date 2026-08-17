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
Type: **Kumbh Sans** (variable), loaded via `next/font` — same face as the reference site.

## Avatar and favicon

Both come from `profile` in [`content/site.ts`](content/site.ts):

- `avatarImage` is the photo — `public/avatar.jpg`, a 512×512 square crop
- `avatarEmoji` is the fallback, used whenever `avatarImage` is `null`

`public/avatar.jpg` was cropped from the full-resolution original in
`design-assets/` (gitignored, ~10MB — anything in `/public` is served publicly).
To re-crop, change the face centre and side length and re-run:

```python
from PIL import Image
im = Image.open("design-assets/Yarrousha B&W (1 of 1).jpg")
fx, side = 4208, 1450       # face centre x; smaller side = tighter on the face
top  = 5250 - side          # 5250 is the cup/hands line — keep the bottom above it
left = int(fx - side/2)
im.crop((left, top, left+side, top+side)).resize((512,512), Image.LANCZOS)\
  .convert("RGB").save("public/avatar.jpg", quality=90, optimize=True)
```

The `5250` matters: below it the original shows the coffee cup and hands, which
shouldn't appear in the avatar. Anchor the bottom there and grow the crop upward.

To swap in a Memoji instead: on iPhone, Messages → Memoji sticker → long-press →
Save, drop the PNG in `/public`, and point `avatarImage` at it.

The browser-tab icon is [`app/icon.svg`](app/icon.svg) — an emoji in an SVG `<text>`,
picked up automatically by the App Router. Keep its emoji in step with `avatarEmoji`.

The avatar floats on a 4s loop, which pauses under `prefers-reduced-motion`.

The original black-and-white photo is in `design-assets/` (gitignored, ~10MB).
Nothing references it now, but the crop recipe is in the git history if it's wanted back.

## Deploy

Push to GitHub, import the repo on Vercel. No env vars needed.
