# Yara Ghadeer — Portfolio

Next.js (App Router) + Tailwind CSS. A scrolling homepage plus four case study pages
rendered from a shared template.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Password gate — TEMPORARY, remove before launch

The whole site sits behind a password (`2026`) while the case studies are being
written. It is a deliberate hold, not a permanent feature.

**While the gate is on, Google cannot index the site** — crawlers are redirected to
`/gate`. So it has to come off before the portfolio is shared or submitted anywhere.

### Removing it

Fastest, no deploy needed: in Vercel → Settings → Environment Variables, set
`SITE_PASSWORD` to an **empty string**. The gate switches off on the next request.

To take the code out entirely:

1. Delete `proxy.ts`, `lib/gate.ts`, and `app/gate/`
2. Nothing else references them — no imports to clean up

### How it works

- [`proxy.ts`](proxy.ts) redirects to `/gate` unless a matching cookie is present
- [`lib/gate.ts`](lib/gate.ts) reads `SITE_PASSWORD`, falling back to `2026`
- [`app/gate/page.tsx`](app/gate/page.tsx) is the styled form; a server action sets an
  httpOnly cookie good for 30 days

The OG image and favicon are excluded from the gate on purpose, so links shared
while it is on still show a preview.

A note on strength: the check runs server-side so the password never reaches the
browser bundle, but a four-digit password is guessable in seconds. It keeps the
work off casual public view; it protects nothing confidential.

## Editing content

All copy lives in [`content/site.ts`](content/site.ts) — headline, cards, case studies, links.
Layout lives in `components/`, one file per section. Editing text should never mean touching layout.

Things marked as placeholders today:

- **Case study copy** — every section is placeholder prose in
  [`content/cases.ts`](content/cases.ts). No invented metrics: the outcome stats
  read "—" until real figures exist.
- **Case study screens** — the three Solution slots per project still show the grey
  "Screen — to be added" block. The four hero mockups are in `public/cases/`.

## Case studies

Four pages — `/watpay`, `/payflex`, `/aesthetic-me`, `/strada` — all render from one
template at [`app/[slug]/page.tsx`](app/%5Bslug%5D/page.tsx), driven by
[`content/cases.ts`](content/cases.ts). Adding a project means adding an object to
that array; the route, the homepage card and the "Next case" loop follow from it.

Section order: hero (name, one-liner, ROLE/TIMELINE/PLATFORM, main image) → Overview
→ The Problem (dark) → My Approach → The Solution (alternating text/image) →
The Outcome (dark) → Next case.

The homepage "How I Work" cards are derived from the same array, so a project's name,
one-liner and image are defined once and cannot drift between the two.

### Adding real images

Drop files in `public/cases/` and point the relevant `src` at them:

```ts
image: { src: "/cases/watpay-dashboard.png", alt: "WatPay — card controls", ...SCREEN },
```

The hero mockups are transparent PNGs at 1706x1311, so `ImageSlot` renders a real
image at its own aspect ratio with no background — cropping it to a fixed box would
cut the phone off the edge. Only the empty placeholder uses a 16:10 grey block.
Width and height are always passed so space is reserved before the image loads.

Alt text is a required prop, not an afterthought.

Note `proxy.ts` skips any path containing a dot. `next/image` fetches the source
file to optimise it, so gating `/cases/*.png` breaks every image on the site.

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

Push to GitHub; Vercel deploys `main` automatically. The only environment variable
is the optional `SITE_PASSWORD` described above.
