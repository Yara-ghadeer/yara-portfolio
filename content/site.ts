/**
 * Single source of truth for every piece of copy on the site.
 * Edit text here — layout lives in /components.
 */

import { listedCases, tieDashes } from "./cases";

export const profile = {
  name: "Yara Ghadeer",
  title: "Senior Product Designer & Product Owner",
  email: "yaraghadeer846@gmail.com",
  linkedin: "https://www.linkedin.com/in/yara-ghadeer/",
  // ?v bumps when the file is replaced, so a browser holding the old copy
  // fetches the new one instead of serving it from cache.
  resume: "/Yara-Ghadeer.pdf?v=4",

  /**
   * Avatar, shown in the header and footer.
   * Drop an exported Memoji PNG in /public and point `avatarImage` at it —
   * while that's null, `avatarEmoji` renders instead.
   * Keep app/icon.svg in step so the browser tab matches.
   */
  avatarEmoji: "🙂",
  avatarImage: "/avatar.jpg" as string | null,
};

export const nav = [
  { label: "Work", href: "/work" },
  {
    label: "Resume",
    href: profile.resume,
    external: true,
    ariaLabel: "Yara Ghadeer resume, opens in a new tab",
  },
  { label: "Contact", href: "#contact" },
];

export const work = tieDashes({
  heading: "Selected Work",
  subtext: "Four projects, from research through to shipped product",
});

export const hero = tieDashes({
  headline: ["Designing products", "Owning outcomes"],
  subtext:
    "7+ years in the game — designing products, then owning them. Still obsessed with turning messy problems into simple flows.",
  cta: { label: "Contact me", href: profile.linkedin, external: true },
});

/**
 * Section 2 — the sticky statement.
 * `emphasis: true` renders black, `false` renders grey. That contrast is what
 * gives the sentence its rhythm.
 */
export const whatILove = tieDashes({
  heading: "How I Work",
  statement: [
    { text: "I love building products end to end", emphasis: true },
    { text: ", but even more, I love when ", emphasis: false },
    { text: "the right thing ships", emphasis: true },
  ],
  cards: [
    {
      title: "Products first, screens second",
      body: "I start from the business goal and the user's problem, then design backwards — so every screen exists for a reason.",
    },
    {
      title: "Writing the requirements, not just the screens",
      body: "I turn ideas into clear specs, acceptance criteria, and scoped tickets developers can build from without guessing.",
    },
    {
      title: "Sketching, wireframing, polishing",
      body: "I take flows from first sketch to dev-ready UI — and stay hands-on with the details until it ships.",
    },
    {
      title: "Testing what ships",
      body: "I run UAT against the requirements I wrote, so what reaches users matches what we promised.",
    },
  ],
});

/**
 * Section 3 — case studies.
 * Case study pages get added one by one later; `href` stays "#" until then.
 */
export const howIWork = tieDashes({
  heading: "Selected Work",
  subtext: "Design and product ownership, in practice",
  /**
   * Derived from content/cases.ts, so a project's name, one-liner and image are
   * defined once and cannot drift between the homepage and its case study.
   * Rendered as an even 2x2 grid — no featured card.
   */
  cases: listedCases.map((study) => ({
    name: study.name,
    label: study.cardLabel ?? study.tagline,
    href: `/${study.slug}`,
    image: study.hero,
    fit: study.cardImageFit,
    cta: "Read case",
    status: study.status ?? "live",
    // The same line /work shows under the tagline.
    meta: `${study.meta.role} · ${study.meta.timeline}`,
  })),
});

export const beyondDesign = tieDashes({
  heading: "Beyond Design",
  subtext: "Where product ownership meets design",
  cards: [
    {
      title: "From designer to owner",
      body: "Promoted to Product Owner after proving I could carry features from idea to release — not just design them.",
    },
    {
      title: "Trade-offs, decided",
      body: "I prioritise what ships and what waits, then defend the call to the team with the reasoning written down.",
    },
    {
      title: "Decisions, documented",
      body: "I keep the team aligned by turning discussions into documented decisions — not buried chat messages.",
    },
    {
      title: "Bridging business and build",
      body: "I sit between business vision and engineering reality — and translate both directions.",
    },
  ],
});

export const footer = tieDashes({
  /** The line under the name in the footer. Shorter than `profile.title`,
   *  which still carries both roles for the page title and the share cards. */
  subtitle: "Senior Product Designer",
  copyright: "© 2026 — Yara Ghadeer",
  actions: [
    { label: "Email me", href: `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.linkedin, external: true },
  ],
});
