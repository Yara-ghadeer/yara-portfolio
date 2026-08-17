/**
 * Single source of truth for every piece of copy on the site.
 * Edit text here — layout lives in /components.
 */

export const profile = {
  name: "Yara Ghadeer",
  title: "Product Owner & Senior Product Designer",
  email: "yaraghadeer846@gmail.com",
  linkedin: "https://www.linkedin.com/in/yara-ghadeer/",
  // TODO: swap in the real resume link — the nav button points here.
  resume: "#",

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
  { label: "Work", href: "#work" },
  { label: "Resume", href: profile.resume, external: true },
  { label: "Contact", href: `mailto:${profile.email}` },
];

export const hero = {
  headline: ["Designing products", "Owning outcomes"],
  subtext:
    "6+ years in the game — designing products, then owning them. Still obsessed with turning messy problems into simple flows.",
  cta: { label: "Contact me", href: profile.linkedin, external: true },
};

/**
 * Section 2 — the sticky statement.
 * `emphasis: true` renders black, `false` renders grey. That contrast is what
 * gives the sentence its rhythm.
 */
export const whatILove = {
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
};

/**
 * Section 3 — case studies.
 * Case study pages get added one by one later; `href` stays "#" until then.
 */
export const howIWork = {
  heading: "How I Work",
  subtext: "Selected work — design and product ownership in practice",
  featured: {
    name: "Msool",
    label: "Property management platform, Saudi Arabia",
    description:
      "Placeholder — case study content coming soon. This card will carry the short intro to the Msool product story.",
    href: "#",
    cta: "Read case",
  },
  cases: [
    {
      name: "Banzeeni",
      label: "On-demand fuel delivery platform, Iraq",
      href: "#",
      cta: "Read case",
    },
    {
      name: "WatPay",
      label: "Fintech payment platform, UAE",
      href: "#",
      cta: "Read case",
    },
  ],
};

export const beyondDesign = {
  heading: "Beyond Design",
  subtext: "Where product ownership meets design",
  cards: [
    {
      title: "From designer to owner",
      body: "Promoted to Product Owner after proving I could carry features from idea to release — not just design them.",
    },
    {
      title: "Specs developers trust",
      body: "I write tickets with clear problems, acceptance criteria, and scope boundaries — so nothing gets lost between design and build.",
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
};

export const footer = {
  copyright: "© 2026 — Yara Ghadeer",
  actions: [
    { label: "Email me", href: `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.linkedin, external: true },
  ],
};
