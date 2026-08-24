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

export type ImageShape = "wide" | "medium" | "tall";

export type CaseImage = {
  src: string | null;
  alt: string;
  /** Intrinsic pixel size — passed to next/image so layout is reserved up front. */
  width: number;
  height: number;
  /** Overrides the shape derived from the proportions. See imageShape(). */
  display?: ImageShape;
};

/**
 * How wide an image should render, worked out from its own proportions.
 *
 *   wide   — flow boards and dashboards. Full content width, text above.
 *   medium — a few screens side by side. Two columns, image gets the larger one.
 *   tall   — a single upright screen. Two columns, capped so it isn't stretched.
 *
 * A portrait board of many screens is tall by ratio but still needs the width,
 * so it carries an explicit `display` instead. The 1600px floor keeps genuinely
 * narrow single screens out of the wider treatment.
 */
export function imageShape(image: CaseImage): ImageShape {
  if (image.display) return image.display;
  const ratio = image.width / image.height;
  if (ratio >= 2) return "wide";
  if (ratio < 1) return image.width >= 1600 ? "medium" : "tall";
  return "medium";
}

export type Persona = {
  name: string;
  type: string;
  summary: string;
  wants: string;
  struggles: string;
};

export type ApproachStep = {
  title: string;
  body: string;
  /** Some steps have a diagram to show; most don't. */
  image?: CaseImage;
  /** Rendered as side-by-side text cards. Deliberately no persona artwork. */
  personas?: Persona[];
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
    tagline: "From classic to cutting-edge beauty commerce",
    meta: {
      role: "Product Designer",
      timeline: "2023 · 8–10 months",
      platform: "Web, Mobile & Dashboards",
    },
    description:
      "Aesthetic Me case study — redesigning a beauty e-commerce site into an AI-powered wellness platform with AR try-on and role-based dashboards.",
    hero: {
      src: "/cases/aesthetic-me.png",
      alt: "Aesthetic Me — storefront on tablet and phone",
      ...SCREEN,
    },
    overview: [
      "Aesthetic Me began as a straightforward beauty e-commerce site. I led its redesign into a full beauty and wellness platform — AI skin analysis, AR try-on, expert guidance, and role-based dashboards — working with a product manager and two engineers over roughly nine months.",
    ],
    problem: {
      statement:
        "Endless product choices, no trusted guidance, and a clunky checkout — users browsed but didn't commit.",
      support:
        "The original platform lacked personalization, expert support, and modern discovery tools, leaving users unsure they were buying the right product for their skin.",
    },
    approach: [
      {
        title: "Research first",
        body: "Qualitative and quantitative insights surfaced three core issues: decision fatigue from too many choices, low trust in product information, and no access to reliable expert advice.",
      },
      {
        title: "Two very different users",
        body: "I mapped the platform around two people with almost nothing in common: the beauty enthusiast exploring products, and the clinic owner running a business on the platform.",
        personas: [
          {
            name: "The beauty enthusiast",
            type: "Shopper",
            summary:
              "Browses often, buys rarely — enjoys discovering products but rarely feels certain enough to commit.",
            wants: "products that suit her skin, chosen without guesswork.",
            struggles:
              "too many near-identical options and no way to tell which one is right for her.",
          },
          {
            name: "The clinic owner",
            type: "Business owner",
            summary:
              "Runs a beauty or skincare practice and uses the platform to reach clients and sell treatments.",
            wants: "to manage her services, listings, and clients in one place.",
            struggles:
              "an interface built for shoppers, with nothing for running a business.",
          },
        ],
      },
      {
        title: "Fix the journey, not the pages",
        body: "Each identified problem got a targeted product answer rather than a cosmetic redesign.",
      },
    ],
    solution: [
      {
        title: "Smarter discovery",
        body: "AI-powered search and smart filters, to cut decision fatigue and personalize what each person sees.",
        image: {
          src: "/cases/aesthetic-me/discovery.png",
          alt: "Product listing narrowing to filtered results, with an AI assistant suggesting alternatives",
          width: 2272,
          height: 832,
        },
      },
      {
        title: "Information users can trust",
        body: "Reviews and expert insight added directly to the product page, so a decision can be made without leaving it.",
        image: {
          src: "/cases/aesthetic-me/reviews.png",
          alt: "Product detail page expanding to show full description and customer reviews",
          width: 2272,
          height: 694,
        },
      },
      {
        title: "Try before you buy",
        body: "AR try-on, so users see a product on their own skin in real time — less uncertainty, fewer returns.",
        image: {
          src: "/cases/aesthetic-me/ar-try-on.png",
          alt: "Virtual beauty tools — makeup and hair colour tried on live through the phone camera",
          width: 2272,
          height: 1003,
        },
      },
      {
        title: "Personal by analysis",
        body: "AI skin analysis that scans for the user's concerns and recommends a routine tailored to them.",
        image: {
          src: "/cases/aesthetic-me/skin-analysis.png",
          alt: "Virtual skincare analytics — selfie capture, facial scan, and a breakdown of skin concerns with recommendations",
          width: 2251,
          height: 757,
        },
      },
      {
        title: "Checkout without friction",
        body: "Multi-address shipping and gift options, for faster and more flexible purchases.",
        image: {
          src: "/cases/aesthetic-me/checkout.png",
          alt: "Checkout with per-item recipients, multiple delivery addresses, and payment summary",
          width: 2272,
          height: 802,
        },
      },
      {
        title: "Beauty at your fingertips",
        body: "The full platform rethought as an on-the-go app experience rather than a shrunken website.",
        image: {
          src: "/cases/aesthetic-me/mobile-app.png",
          alt: "Annotated mobile app screens — curated home feed, AI-powered search, order tracking and returns",
          width: 2560,
          height: 3320,
          // Portrait, but a 2560px-wide board of many screens — needs full width.
          display: "wide",
        },
      },
      {
        title: "One platform, every role",
        body: "Dedicated dashboards for admins, clinics, doctors, and sellers, each built around its own workflow.",
        image: {
          src: "/cases/aesthetic-me/dashboards.png",
          alt: "Role-based dashboard screens for admins, clinics, doctors and sellers",
          width: 2560,
          height: 800,
        },
      },
    ],
    outcome: {
      stats: [
        { value: "+25%", label: "increase in account creations" },
        { value: "+15%", label: "increase in quality lead capture" },
        { value: "MQL tracking", label: "marketing finally able to measure qualified leads" },
      ],
      body: "The upgrade turned Aesthetic Me from an online shop into a go-to destination for personalized beauty and wellness.",
    },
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
