/**
 * Case study content. One entry per page; the template in app/[slug] renders
 * whatever is here, so adding a project means adding an object, not a page.
 *
 * Everything marked placeholder is deliberately generic — no invented metrics,
 * no claims about work that hasn't been described yet. Replace per project.
 *
 * Images: set `src` to a file in /public (e.g. "/cases/watpay-hero.png") and the
 * grey "Screen — to be added" block is replaced automatically.
 */

export type CaseImage = {
  src: string | null;
  alt: string;
  /** Intrinsic pixel size — passed to next/image so layout is reserved up front. */
  width: number;
  height: number;
};

export type ApproachStep = {
  title: string;
  body: string;
  /** Some steps have a diagram to show; most don't. */
  image?: CaseImage;
};

export type SolutionBlock = {
  title: string;
  body: string;
  image: CaseImage;
};

export type CaseStudy = {
  slug: string;
  name: string;
  tagline: string;
  meta: { role: string; timeline: string; platform: string };
  /** Meta description for this page. Falls back to a line built from the tagline. */
  description?: string;
  hero: CaseImage;
  overview: string[];
  problem: { statement: string; support: string };
  approach: ApproachStep[];
  solution: SolutionBlock[];
  /** `stats` is omitted where there are no figures worth showing. */
  outcome: { stats?: { value: string; label: string }[]; body: string };
};

/** The mockups are all exported at this size; screens will be too. */
const SCREEN = { width: 1706, height: 1311 };

const PLACEHOLDER_META = {
  role: "Product Designer",
  timeline: "2023",
  platform: "Web & Mobile",
};

/** Same shape for every project until the real narratives arrive. */
function placeholderBody(project: string): Omit<CaseStudy, "slug" | "name" | "tagline" | "hero"> {
  return {
    meta: { ...PLACEHOLDER_META },
    overview: [
      `Placeholder — this is where the ${project} overview goes: what the product is, who it serves, and where it sat in the business when the work started.`,
      "A second paragraph will cover scope — what was already in place, what was being built from scratch, and which parts of the product this work covered.",
    ],
    problem: {
      statement:
        "Placeholder — the core problem in one or two sentences, stated plainly.",
      support:
        "A short supporting paragraph giving the context behind that problem: what users were running into, what the business was losing, and why the existing approach wasn't holding up.",
    },
    approach: [
      {
        title: "Framing the problem",
        body: "Placeholder — how the problem was scoped and what questions came first.",
      },
      {
        title: "Exploring directions",
        body: "Placeholder — the options considered and why one was taken forward.",
      },
      {
        title: "Designing the flows",
        body: "Placeholder — the core flows and how they were structured.",
      },
      {
        title: "Validating and shipping",
        body: "Placeholder — how the work was tested and handed to engineering.",
      },
    ],
    solution: [
      {
        title: "First key screen",
        body: "Placeholder — what this part of the product does and the decision behind it. Two lines of description sit here alongside the screen.",
        image: { src: null, alt: `${project} — first key screen`, ...SCREEN },
      },
      {
        title: "Second key screen",
        body: "Placeholder — the next significant piece of the flow, and what it solves for the user.",
        image: { src: null, alt: `${project} — second key screen`, ...SCREEN },
      },
      {
        title: "Third key screen",
        body: "Placeholder — a final area of the product, closing out the story of how the solution fits together.",
        image: { src: null, alt: `${project} — third key screen`, ...SCREEN },
      },
    ],
    outcome: {
      stats: [
        { value: "—", label: "Metric to be added" },
        { value: "—", label: "Metric to be added" },
        { value: "—", label: "Metric to be added" },
      ],
      body: "Placeholder — a short paragraph on what shipped and what changed as a result. Real figures go in the three lines above.",
    },
  };
}

/** Display order, and the order "Next case" loops through. */
export const cases: CaseStudy[] = [
  {
    slug: "watpay",
    name: "WatPay",
    tagline: "From transfers to total control",
    meta: {
      role: "Product Designer",
      timeline: "2021 – 2023",
      platform: "Web & Mobile",
    },
    description:
      "WatPay case study — designing a unified fintech platform for accounts, cards, and crypto, from research to shipped product.",
    hero: {
      src: "/cases/watpay.png",
      alt: "WatPay — payments platform shown on tablet and phone",
      ...SCREEN,
    },
    overview: [
      "WatPay started as a money-transfer service. I joined as the product designer to help turn it into a full payment platform — accounts, cards, crypto, and multi-currency wallets in one place.",
      "I owned the end-to-end design: research, flows, wireframes, and the final UI for both the mobile app and the web platform.",
    ],
    problem: {
      statement:
        "Managing money across transfers, cards, and crypto meant juggling separate apps — and signing up for each one meant fighting through heavy KYC.",
      support:
        "WatPay needed to unify these into one product without making onboarding feel like paperwork — for both individual users (KYC) and businesses (KYB).",
    },
    approach: [
      {
        title: "Research & inspiration",
        body: "I studied how leading fintech products handle multi-asset accounts and onboarding, and where they lose people along the way.",
      },
      {
        title: "Core structure",
        body: "I mapped the platform's architecture before drawing any screens: accounts, cards, crypto, and transactions, and how each one leads into the next.",
        image: {
          src: "/cases/watpay/sitemap.png",
          alt: "WatPay site map — accounts, crypto, transactions, cards and vaults, each branching into detail and creation screens",
          width: 2560,
          height: 1224,
        },
      },
      {
        title: "Sketching first",
        body: "Rough flows on paper, so the structure could be tested and thrown away cheaply before anything reached high fidelity.",
        image: {
          src: "/cases/watpay/sketches.png",
          alt: "Hand-drawn wireframe sketches of the home, cards, stocks and spaces screens",
          width: 2272,
          height: 1761,
        },
      },
      {
        title: "Design system",
        body: "Consistent components across app and web, so the product could keep adding features without needing a redesign.",
      },
    ],
    solution: [
      {
        title: "Home & navigation",
        body: "One balance-first home screen, with accounts, crypto, and cards each a single tab away.",
        image: {
          src: "/cases/watpay/home-annotated.png",
          alt: "Annotated WatPay home screens showing the tab bar, header icons, account card, transactions list and total wealth",
          width: 2272,
          height: 2911,
        },
      },
      {
        title: "KYC & KYB without the pain",
        body: "Step-by-step verification split into small, clear stages with visible progress — for individuals and for businesses.",
        image: {
          src: "/cases/watpay/kyc-kyb-flow.png",
          alt: "KYC identity verification screens above KYB business verification screens, each a short sequence of steps",
          width: 2272,
          height: 3068,
        },
      },
      {
        title: "Crypto that feels like banking",
        body: "Buying, selling, and holding digital assets using the same patterns as fiat — no separate “crypto app” feeling.",
        image: {
          src: "/cases/watpay/crypto.png",
          alt: "WatPay crypto screens — portfolio balance, asset detail with price history, and a buy flow",
          width: 2272,
          height: 2720,
        },
      },
      {
        title: "Cards, virtual and physical",
        body: "Instant card creation, spending controls, and a clear view of where the money went.",
        image: {
          src: "/cases/watpay/cards.png",
          alt: "WatPay card screens — card overview, spending limit, card settings and delivery tracking",
          width: 2272,
          height: 2729,
        },
      },
    ],
    outcome: {
      body: "WatPay shipped as a unified payment platform across iOS, Android, and web. The redesigned KYC flow took onboarding from a support burden to a self-serve step, and the design system carried the product through two years of feature growth without a visual rebuild.",
    },
  },
  {
    slug: "aesthetic-me",
    name: "Aesthetic Me",
    tagline: "Beauty commerce platform with guided product discovery",
    hero: { src: "/cases/aesthetic-me.png", alt: "Aesthetic Me — beauty storefront on tablet and phone", ...SCREEN },
    ...placeholderBody("Aesthetic Me"),
  },
  {
    slug: "payflex",
    name: "PayFLEX",
    tagline: "Multi-currency accounts and cards dashboard",
    hero: { src: "/cases/payflex.png", alt: "PayFLEX — accounts and cards dashboard on desktop and phone", ...SCREEN },
    ...placeholderBody("PayFLEX"),
  },
  {
    slug: "strada",
    name: "Strada",
    tagline: "Fitness platform built around lasting habits",
    hero: { src: "/cases/strada.png", alt: "Strada — fitness platform on tablet and phone", ...SCREEN },
    ...placeholderBody("Strada"),
  },
];

export function caseBySlug(slug: string) {
  return cases.find((item) => item.slug === slug);
}

/** What search engines and link previews show for a case study page. */
export function caseDescription(study: CaseStudy) {
  return study.description ?? `${study.name} case study — ${study.tagline}.`;
}
