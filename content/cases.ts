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
  /**
   * The file already carries its own rounded corners and border, so the site
   * must not clip it again — two radii at different sizes leave a doubled edge.
   */
  framed?: boolean;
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
  /** One or more screens. Several render stacked, sharing the block's heading. */
  images: CaseImage[];
};

export type CaseStudy = {
  slug: string;
  name: string;
  /** The line under the name on the case study page itself. */
  tagline: string;
  /** Label on the homepage and /work cards. Falls back to the tagline. */
  cardLabel?: string;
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
        images: [{ src: null, alt: `${project} — first key screen`, ...SCREEN }],
      },
      {
        title: "Second key screen",
        body: "Placeholder — the next significant piece of the flow, and what it solves for the user.",
        images: [{ src: null, alt: `${project} — second key screen`, ...SCREEN }],
      },
      {
        title: "Third key screen",
        body: "Placeholder — a final area of the product, closing out the story of how the solution fits together.",
        images: [{ src: null, alt: `${project} — third key screen`, ...SCREEN }],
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
        images: [
          {
            src: "/cases/watpay/home-annotated.png",
            alt: "Annotated WatPay home screens showing the tab bar, header icons, account card, transactions list and total wealth",
            width: 2272,
            height: 2911,
          },
        ],
      },
      {
        title: "KYC & KYB without the pain",
        body: "Step-by-step verification split into small, clear stages with visible progress — for individuals and for businesses.",
        images: [
          {
            src: "/cases/watpay/kyc-kyb-flow.png",
            alt: "KYC identity verification screens above KYB business verification screens, each a short sequence of steps",
            width: 2272,
            height: 3068,
          },
        ],
      },
      {
        title: "Crypto that feels like banking",
        body: "Buying, selling, and holding digital assets using the same patterns as fiat — no separate “crypto app” feeling.",
        images: [
          {
            src: "/cases/watpay/crypto.png",
            alt: "WatPay crypto screens — portfolio balance, asset detail with price history, and a buy flow",
            width: 2272,
            height: 2720,
          },
        ],
      },
      {
        title: "Cards, virtual and physical",
        body: "Instant card creation, spending controls, and a clear view of where the money went.",
        images: [
          {
            src: "/cases/watpay/cards.png",
            alt: "WatPay card screens — card overview, spending limit, card settings and delivery tracking",
            width: 2272,
            height: 2729,
          },
        ],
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
        images: [
          {
            src: "/cases/aesthetic-me/discovery.png",
            alt: "Product listing narrowing to filtered results, with an AI assistant suggesting alternatives",
            width: 2272,
            height: 832,
          },
        ],
      },
      {
        title: "Information users can trust",
        body: "Reviews and expert insight added directly to the product page, so a decision can be made without leaving it.",
        images: [
          {
            src: "/cases/aesthetic-me/reviews.png",
            alt: "Product detail page expanding to show full description and customer reviews",
            width: 2272,
            height: 694,
          },
        ],
      },
      {
        title: "Try before you buy",
        body: "AR try-on, so users see a product on their own skin in real time — less uncertainty, fewer returns.",
        images: [
          {
            src: "/cases/aesthetic-me/ar-try-on.png",
            alt: "Virtual beauty tools — makeup and hair colour tried on live through the phone camera",
            width: 2272,
            height: 1003,
          },
        ],
      },
      {
        title: "Personal by analysis",
        body: "AI skin analysis that scans for the user's concerns and recommends a routine tailored to them.",
        images: [
          {
            src: "/cases/aesthetic-me/skin-analysis.png",
            alt: "Virtual skincare analytics — selfie capture, facial scan, and a breakdown of skin concerns with recommendations",
            width: 2251,
            height: 757,
          },
        ],
      },
      {
        title: "Checkout without friction",
        body: "Multi-address shipping and gift options, for faster and more flexible purchases.",
        images: [
          {
            src: "/cases/aesthetic-me/checkout.png",
            alt: "Checkout with per-item recipients, multiple delivery addresses, and payment summary",
            width: 2272,
            height: 802,
          },
        ],
      },
      {
        title: "Beauty at your fingertips",
        body: "The full platform rethought as an on-the-go app experience rather than a shrunken website.",
        images: [
          {
            src: "/cases/aesthetic-me/mobile-app.png",
            alt: "Annotated mobile app screens — curated home feed, AI-powered search, order tracking and returns",
            width: 2560,
            height: 3320,
            // Portrait, but a 2560px-wide board of many screens — needs full width.
            display: "wide",
          },
        ],
      },
      {
        title: "One platform, every role",
        body: "Dedicated dashboards for admins, clinics, doctors, and sellers, each built around its own workflow.",
        images: [
          {
            src: "/cases/aesthetic-me/dashboards.png",
            alt: "Role-based dashboard screens for admins, clinics, doctors and sellers",
            width: 2560,
            height: 800,
          },
        ],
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
    tagline: "From chaos to control — finance through white-label design",
    meta: {
      role: "Product Designer",
      timeline: "2024 · 3 months",
      platform: "Web Dashboards & Mobile",
    },
    description:
      "PayFLEX case study — designing a white-label fintech platform for admins, companies, and customers, from research to a shipped role-based system.",
    hero: {
      src: "/cases/payflex.png",
      alt: "PayFLEX — dashboard on desktop and phone",
      ...SCREEN,
    },
    overview: [
      "PayFLEX is a scalable financial platform serving three very different users — admins, companies, and customers — in one system. I designed the white-label dashboard experience: fiat and crypto transactions, role-based access, and full branding control for companies, working with a product manager and two engineers in a three-month sprint.",
    ],
    problem: {
      statement:
        "Fintech platforms had fragmented tools and poor user experience — admins drowned in compliance, companies couldn't customize, and customers dropped off during confusing transactions.",
      support:
        "The platform needed to simplify financial operations for all three roles without sacrificing security or flexibility.",
    },
    approach: [
      {
        title: "Understanding user needs",
        body: "40+ interviews and a competitive analysis revealed $2.1M in annual inefficiencies.",
      },
      {
        title: "Prioritizing what matters",
        body: "I mapped needs and risks in workshops, which led to an MVP feature set aligned with both business goals and user frustrations.",
      },
      {
        title: "Iterative testing & design",
        body: "Prototypes validated through usability tests and developer syncs, producing a scalable system that reached 87% validation before build.",
      },
      {
        title: "Ready for launch",
        body: "Three agile sprints, QA-tested designs, and a modular library — 92% adoption within 30 days.",
      },
    ],
    solution: [
      {
        title: "Admin experience",
        body: "A unified security console with real-time alerts, role-based access, and a custom report builder. Incident response time dropped 60%, supporting $2.8M in daily transactions.",
        images: [
          {
            src: "/cases/payflex/admin-dashboard.png",
            alt: "PayFLEX admin dashboard — pending company approvals, transaction volume, accounts and cards",
            width: 2000,
            height: 1610,
            // Dense dashboard UI — needs the full card width to be readable.
            display: "wide",
            framed: true,
          },
          {
            src: "/cases/payflex/admin-company-management.png",
            alt: "Company management — a company record with status, registration details and contact information",
            width: 2000,
            height: 1342,
            // Dense dashboard UI — needs the full card width to be readable.
            display: "wide",
            framed: true,
          },
        ],
      },
      {
        title: "Company experience",
        body: "A no-code white-label studio, theme marketplace, and templated permission controls. Companies onboard clients 40% faster, without developer support.",
        images: [
          {
            src: "/cases/payflex/company-payment-links.png",
            alt: "Payment link builder with a live preview, currency selection, limits and a QR code to pay",
            width: 2000,
            height: 1654,
            // Dense dashboard UI — needs the full card width to be readable.
            display: "wide",
            framed: true,
          },
          {
            src: "/cases/payflex/company-verification.png",
            alt: "Entity verification — an eight-step wizard collecting significant parties and company details",
            width: 2000,
            height: 1542,
            // Dense dashboard UI — needs the full card width to be readable.
            display: "wide",
            framed: true,
          },
        ],
      },
      {
        title: "Customer experience",
        body: "A frictionless three-step payment process with biometric login, real-time status updates, and a unified wallet. 92% task success, and 20% fewer drop-offs among returning users.",
        images: [
          {
            src: "/cases/payflex/customer-accounts.png",
            alt: "Customer accounts — recent recipients with an add-beneficiary flow for individuals or businesses",
            width: 2000,
            height: 1358,
            // Dense dashboard UI — needs the full card width to be readable.
            display: "wide",
            framed: true,
          },
          {
            src: "/cases/payflex/customer-trading.png",
            alt: "Buying and selling crypto — order book, price chart and a buy panel alongside asset balances",
            width: 2000,
            height: 1456,
            // Dense dashboard UI — needs the full card width to be readable.
            display: "wide",
            framed: true,
          },
        ],
      },
    ],
    outcome: {
      stats: [
        { value: "+92%", label: "task success" },
        { value: "+60%", label: "operational efficiency" },
        { value: "+85%", label: "onboarding completion" },
        { value: "$2.1M", label: "inefficiencies uncovered" },
      ],
      body: "PayFLEX shipped as a role-based white-label platform — proof that outcome-driven design and lightweight research can move real business numbers in a three-month window.",
    },
  },
  {
    slug: "gravii",
    name: "Gravii",
    tagline: "From dropout to dedication — fitness routines that stick",
    cardLabel: "Fitness platform built around lasting habits",
    meta: {
      role: "Product Designer",
      timeline: "2025 · 3 months",
      platform: "Responsive Web & Mobile",
    },
    description:
      "Gravii case study — designing a habit-driven fitness MVP with behavioral frameworks, from research to test-ready product in three months.",
    hero: {
      src: "/cases/gravii.png",
      alt: "Gravii — fitness platform on tablet and phone",
      ...SCREEN,
    },
    overview: [
      "Gravii tackles a brutal industry stat: most gym-goers quit within three months. Instead of another cluttered fitness app, Gravii is a lightweight, habit-driven product built around ease, excitement, and visible progress.",
      "I designed the MVP end to end in three months — from behavioral research to test-ready screens — with a product manager and two engineers.",
    ],
    problem: {
      statement:
        "60% of gym-goers quit within three months — not because they lack plans, but because apps guilt them instead of guiding them.",
      support:
        "Gravii needed to replace paper planners with digital structure, build retention through habit formation, and encourage action without guilt — as a lean, testable MVP.",
    },
    approach: [
      {
        title: "Discovery",
        body: "I interviewed fitness beginners to uncover what actually motivates them. The insight that shaped everything: \u201cI need excitement, not guilt-trips.\u201d A competitive audit showed cluttered interfaces were a core dropout driver.",
      },
      {
        title: "A behavioral framework, not just screens",
        body: "Built on the Hook Model — trigger, action, reward, investment: location-based class reminders, one-tap workout start, streak tracking, and custom plan creation.",
      },
      {
        title: "Rapid iterations",
        body: "Stripped social features to focus on core value, simplified the flows users got stuck in, and kept the MVP lean enough to test inside the timeline.",
      },
    ],
    solution: [
      {
        title: "Onboarding in seconds",
        body: "Join with Apple, Google, or email, choose a name, and start moving. No forms, no friction.",
        images: [
          {
            src: "/cases/gravii/onboarding.png",
            alt: "Gravii onboarding — splash, sign-up options, email entry and username selection",
            width: 2272,
            height: 1154,
            // Four screens in a row at 1.97 — a hair under the wide threshold.
            display: "wide",
          },
        ],
      },
      {
        title: "A home built around the habit",
        body: "A weekly streak view, today's progress, and the next session one tap away.",
        images: [
          {
            src: "/cases/gravii/home-lifestyle.png",
            alt: "Gravii home screen beside the brand's lifestyle photography — weekly streak, upcoming events and the next session",
            width: 2560,
            height: 1280,
          },
        ],
      },
      {
        title: "Classes without the clutter",
        body: "Browse programs and book a class in a flow closer to a calendar than a gym app.",
        images: [
          {
            src: "/cases/gravii/classes.png",
            alt: "Gravii class browsing — filters by type with stretching and yoga sessions, beside the weekly home view",
            width: 2272,
            height: 1536,
          },
        ],
      },
      {
        title: "Reflection that builds commitment",
        body: "Light journaling prompts that turn workouts into a personal record rather than a chore.",
        images: [
          {
            src: "/cases/gravii/journaling.png",
            alt: "Gravii journal history with reflective prompts, beside a still-life of a journaling session",
            width: 2272,
            height: 1537,
          },
        ],
      },
    ],
    outcome: {
      stats: [
        { value: "+88%", label: "task success in usability testing" },
        { value: "+78%", label: "onboarding completion" },
        { value: "3 months", label: "from research to test-ready MVP" },
      ],
      body: "Gravii proved that behavior-driven UX — clarity, quick wins, and emotional rewards — can turn an app people abandon into one they return to.",
    },
  },
];

export function caseBySlug(slug: string) {
  return cases.find((item) => item.slug === slug);
}

/** What search engines and link previews show for a case study page. */
export function caseDescription(study: CaseStudy) {
  return study.description ?? `${study.name} case study — ${study.tagline}.`;
}
