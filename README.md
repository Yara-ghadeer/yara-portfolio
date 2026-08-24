# Yara Ghadeer — Portfolio

Next.js (App Router) + Tailwind CSS. A scrolling homepage plus four case study pages
rendered from a shared template.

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

- **Case studies** — WatPay is written and illustrated. PayFLEX, Aesthetic Me and
  Strada are still placeholder prose in [`content/cases.ts`](content/cases.ts) with
  grey "Screen — to be added" blocks in their Solution sections. No invented metrics:
  their outcome stats read "—" until real figures exist.

## Case studies

`/work` lists all four stacked; the homepage shows the same four as a 2x2 grid. Both
read from the `cases` array, so its order drives both.

Four pages — `/watpay`, `/payflex`, `/aesthetic-me`, `/strada` — all render from one
template at [`app/[slug]/page.tsx`](app/%5Bslug%5D/page.tsx), driven by
[`content/cases.ts`](content/cases.ts). Adding a project means adding an object to
that array; the route and the homepage card follow from it.

Section order: hero (name, one-liner, ROLE/TIMELINE/PLATFORM, main image) → Overview
→ The Problem (dark) → My Approach → The Solution (alternating text/image) →
The Outcome (dark). The page ends on the outcome; navigation back out is the nav.

The homepage "How I Work" cards are derived from the same array, so a project's name,
one-liner and image are defined once and cannot drift between the two.

### Adding real images

Hero mockups live in `public/cases/`; per-project screens go in a subfolder named
after the slug, as `public/cases/watpay/` does. Point the relevant `src` at them:

```ts
image: { src: "/cases/watpay-dashboard.png", alt: "WatPay — card controls", ...SCREEN },
```

The hero mockups are transparent PNGs at 1706x1311, so `ImageSlot` renders a real
image at its own aspect ratio with no background — cropping it to a fixed box would
cut the phone off the edge. Only the empty placeholder uses a 16:10 grey block.
Width and height are always passed so space is reserved before the image loads.

Alt text is a required prop, not an afterthought.

One thing to preserve if a password gate is ever reintroduced: `next/image` fetches
the source file to optimise it, so gating `/cases/*.png` breaks every image on the
site. Gate pages, not files.

## Design tokens

Defined in [`tailwind.config.ts`](tailwind.config.ts):

| Token | Value | Use |
| --- | --- | --- |
| `canvas` | `#F5F5F6` | page background |
| `ink` | `#171717` | text, pill buttons |
| `oncard` | `#F3F3F3` | text on the dark cards |
| `subtle` | `#8A8A8A` | small grey labels |
| `muted` | `#9A9A9E` | grey emphasis text, labels |
| `line` | `#E3E3E5` | dividers |

There is deliberately no flat-black colour token. Every dark card uses the
`.gradient-card` class in `app/globals.css`, so they cannot drift apart.

Type scale tokens — `display` / `title` / `subtitle` / `name` / `body` / `micro` /
`tagline` — carry size, line height, weight and tracking together. Sizes were
measured off the reference site at a 1440px viewport.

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
fx, side, bottom = 4208, 1820, 5340    # face centre x, crop size, bottom edge
left, top = int(fx - side/2), bottom - side
im.crop((left, top, left+side, bottom)).resize((512,512), Image.LANCZOS)\
  .convert("RGB").save("public/avatar.jpg", quality=90, optimize=True)
```

Two boundaries in the original constrain this crop, and both must be respected —
the avatar should show head and shoulders only, no hands:

- **y ≥ 5360** is the hand holding the cup, so `bottom` stays at 5340
- **x ≥ 5150** is the other hand, so `side` cannot exceed ~1860 at this centre

1820 is therefore about as wide as the framing can go. Use a smaller `side` for a
tighter crop; the bottom edge stays anchored either way.

To swap in a Memoji instead: on iPhone, Messages → Memoji sticker → long-press →
Save, drop the PNG in `/public`, and point `avatarImage` at it.

The browser-tab icon is [`app/icon.png`](app/icon.png) — a white "Y" on a black
rounded square. The Open Graph card is [`app/opengraph-image.png`](app/opengraph-image.png).
Both were generated in real Kumbh Sans; the App Router picks them up by filename.

The avatar floats on a 4s loop, which pauses under `prefers-reduced-motion`.

The original black-and-white photo is in `design-assets/` (gitignored, ~10MB).
Nothing references it now, but the crop recipe is in the git history if it's wanted back.

## Deploy

Push to GitHub; Vercel deploys `main` automatically. No environment variables needed.

The site is public and indexable — `robots` is set to `index, follow` in
`app/layout.tsx`, which matters because the Figma site previously on this domain
had `noindex`.
