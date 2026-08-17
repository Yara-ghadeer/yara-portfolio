/**
 * Single source of truth for every piece of copy on the site.
 * Edit text here — layout lives in /components.
 */

export const profile = {
  name: "Yara Ghadeer",
  title: "Product Owner & Senior Product Designer",
  email: "yaraghadeer846@gmail.com",
  linkedin: "https://www.linkedin.com/in/yara-ghadeer/",
  // TODO: replace with the real resume link when ready.
  resume: "#",
  initials: "YG",
  // Square crop of the original in /design-assets. Null falls back to initials.
  avatar: "/avatar.jpg" as string | null,
};

export const hero = {
  headline: ["Designing products", "Owning outcomes"],
  subtext:
    "6+ years shipping fintech and SaaS products across the Middle East. Currently owning product at Msool — a property management platform in Saudi Arabia — from requirements to release.",
  cta: { label: "Contact me", href: `mailto:${profile.email}` },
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
      title: "Thinking in products, not just screens",
      body: "I zoom out before zooming in — aligning design with user goals, business needs, and long-term strategy.",
    },
    {
      title: "Writing the requirements, not just the screens",
      body: "I turn ideas into clear specs, acceptance criteria, and scoped tickets developers can build from without guessing.",
    },
    {
      title: "Sketching, wireframing, polishing",
      body: "From rough concepts to high-fidelity UI — I move fast and stay pixel-aware to the very end.",
    },
    {
      title: "Testing what ships",
      body: "I run UAT against the requirements I wrote, so what reaches users matches what we promised.",
    },
    {
      title: "Digging into what others are doing — and why",
      body: "I study market trends and competitor flows to keep product decisions sharp and relevant.",
    },
  ],
};

/**
 * Section 3 — case studies.
 * Case study pages get added one by one later; `href` stays "#" until then.
 */
export const howIWork = {
  heading: "How I Work",
  subtext: "I believe in products that work for people",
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
      body: "I sit between the CEO's vision and the dev team's reality, and translate both directions.",
    },
  ],
};

export const footer = {
  copyright: "© 2026 — Yara Ghadeer",
  // The header carries no links, so the resume lives down here instead.
  actions: [
    { label: "Email me", href: `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.linkedin, external: true },
    { label: "Resume", href: profile.resume, external: true },
  ],
};
