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
  /** One marker-pen line under the body, in the `rows` layout. */
  highlight?: string;
  /** Chip fill for `highlight`. Without one the chip keeps Msool's purple. */
  highlightFill?: string;
  /** One or more screens. Several render stacked, sharing the block's heading. */
  images: CaseImage[];
  /** Micro labels centred under each phone, 12px below the tile. With one
   *  board holding several phones, pass one label per phone and they spread
   *  across the tile; with several boards, one label sits under each. */
  screenLabels?: string[];
  /** `pair`: two to four phone screens side by side on one grey tile at the
   *  same scale, bottoms aligned, each opening its own lightbox. */
  layout?: "pair";
};

/**
 * A labelled block: a narrow label column beside a wide body column, with an
 * optional divider, second label, and a wrapping row of short tags below it.
 */
/**
 * A row of screens under the intro body. `caption` sits above the row; each
 * item may carry its own line underneath.
 */
/** `caption` renders as an eyebrow; `body` is one line under it, above the row. */
export type IntroGallery = {
  caption?: string;
  body?: string;
  items: CaptionedImage[];
};

/** One full-width image under the intro body, with an optional caption. */
export type IntroWide = { caption?: string; image: CaseImage };

/** A short verbatim quote with who said it. */
export type AttributedQuote = { name: string; role: string; quote: string };

/** Short verbatim quotes in a grid: bare strings sit on tinted cards with no
 *  attribution; attributed quotes render as plain text, name · role above. */
export type IntroQuotes = {
  label?: string;
  items: (string | AttributedQuote)[];
  /** One paragraph under the grid, reading the quotes together. */
  note?: string;
};

export type IntroSection = {
  label: string;
  body: string[];
  /** A larger closing line, set apart below the body with no label of its own. */
  closing?: string;
  scopeLabel?: string;
  scope?: string[];
  /** Underlines the first occurrence of this phrase in `body`. */
  mark?: string;
  /** Blocks below the body, rendered in this order when present. */
  gallery?: IntroGallery;
  wide?: IntroWide;
  quotes?: IntroQuotes;
};

/** A small card in a Segments row: a bold label and a single line under it. */
export type Segment = { label: string; line: string };

export type SegmentGroup = {
  heading?: string;
  /** Two to four; the row sizes its columns to the count. */
  items: Segment[];
  /** One line under the row, summing the segments up. */
  note?: string;
};

/* ------------------------------------------------------------------ *
 * Ordered case sections.
 *
 * The default template renders a fixed skeleton (intro → problem →
 * approach → solution → outro → outcome). A case that needs a different
 * shape sets `sections` instead: a list of typed blocks rendered in order,
 * after the intro. Optional, so the five older cases are unaffected.
 * ------------------------------------------------------------------ */

/** Caption-bearing image used across several section kinds. */
export type CaptionedImage = { image: CaseImage; caption?: string };

/** A customer card: the quote leads; one micro line names the person and
 *  their role. */
export type PersonaCard = {
  quote: string;
  name: string;
  role: string;
};

/** The driver-side persona, given its own block below the customer cards. */
export type PersonaSpotlight = {
  eyebrow: string;
  quote: string;
  name: string;
  body: string;
  footnote?: string;
};

export type FlowStep = { title: string; body: string; image: CaseImage };

export type ServiceItem = { name: string; image: CaseImage };

export type RoleRow = { name: string; body: string; images: CaseImage[] };

export type FoundChanged = {
  heading: string;
  rows: { found: string; changed: string }[];
};

export type CaseSection =
  | {
      kind: "personas";
      heading: string;
      intro?: string;
      cards: PersonaCard[];
      spotlight?: PersonaSpotlight;
      /** Eyebrow over the closing paragraph. */
      closingLabel?: string;
      closing?: string;
      /** A second paragraph under the closing, set as body. */
      closingReflection?: string;
      /** The brief the research produced, as a dotted list under the closing. */
      brief?: { heading: string; items: string[] };
    }
  | {
      kind: "thesis";
      heading: string;
      statement: string;
      /** Body split around the pill. `mark` underlines a phrase in `bodyAfter`. */
      body: string;
      pill?: string[];
      bodyAfter?: string;
      mark?: string;
      /** Band fill. Defaults to the Banzeeni purple. */
      background?: string;
      /** Colour of the quoted lines and their left rule. Defaults to the Banzeeni teal. */
      accent?: string;
      /** Render the eyebrow in white rather than the muted grey. */
      eyebrowWhite?: boolean;
      /** Phrase in `statement` to wrap in a highlight chip. */
      statementMark?: string;
      /** Chip fill and text colour for `statementMark` and `mark`. Default to the Banzeeni teal / purple. */
      markFill?: string;
      markInk?: string;
    }
  | {
      kind: "beforeAfter";
      heading: string;
      body?: string | string[];
      items: CaptionedImage[];
    }
  | { kind: "scrolly"; heading: string; steps: FlowStep[] }
  | { kind: "steps"; heading: string; steps: FlowStep[] }
  | {
      kind: "carousel";
      heading: string;
      body?: string;
      /** Eyebrow between the lead and the screens. */
      eyebrow?: string;
      items: ServiceItem[];
    }
  | {
      kind: "roles";
      heading: string;
      body?: string;
      mark?: string;
      /** Eyebrow above the role grid. */
      fanHeading?: string;
      /** One line under that eyebrow, before the grid. */
      fanBody?: string;
      rows: RoleRow[];
      /** A two-column row under the grid: eyebrow and copy, then one screen. */
      note?: { title: string; body: string; image: CaseImage };
    }
  | {
      kind: "blueprint";
      heading: string;
      body?: string;
      /** One line between the intro and the board. */
      lead?: string;
      wide: CaptionedImage;
      /** Eyebrow above the principle columns. */
      columnsLabel?: string;
      columns: { title: string; body: string }[];
    }
  | {
      kind: "testing";
      heading: string;
      body?: string;
      workedHeading?: string;
      worked: string[];
      changedHeading?: string;
      groups: FoundChanged[];
    }
  | {
      kind: "foundations";
      heading: string;
      body?: string;
      /** Full-width board first, then the pair side by side from lg. */
      wide?: CaptionedImage;
      pair: CaptionedImage[];
      subheading?: string;
      subbody?: string;
      langs: CaptionedImage[];
    }
  | {
      kind: "wide";
      heading: string;
      body?: string;
      wide: CaptionedImage;
      /** Reflection closer under the card. */
      closing?: string;
    }
  | {
      kind: "outcome";
      heading: string;
      body?: string;
      mark?: string;
      /** A quoted scrap of proof under the stats — a store listing, a review. */
      evidence?: {
        label: string;
        quote: string;
        source?: string;
        /** Makes the card a link, opened in a new tab. */
        href?: string;
      };
      stats: { value: string; label: string }[];
      /** Micro line under the stats — provenance, period. */
      statsNote?: string;
      /** Reflection closer at the foot of the band. */
      closing?: string;
    };

export type CaseStudy = {
  slug: string;
  name: string;
  /** "in-progress" keeps the card on the homepage with a disabled pill and
   *  takes the case out of /work, the route and any case-to-case links.
   *  Defaults to "live". */
  status?: "live" | "in-progress";
  /** One eyebrow line above the title: what the product is and where.
   *  Styled as the meta-row labels, 12px down to the H1. */
  descriptor?: string;
  /** The line under the name on the case study page itself. */
  tagline: string;
  /** Label on the homepage and /work cards. Falls back to the tagline. */
  cardLabel?: string;
  meta: { role: string; timeline: string; platform: string };
  /** Meta description for this page. Falls back to a line built from the tagline. */
  description?: string;
  hero: CaseImage;
  /** Optional: a case can open with `introSection` in place of an Overview card. */
  overview?: string[];
  /**
   * "statement" restacks the hero: an oversized dark tagline, the image
   * full-bleed and flush to the card's bottom edge so the screens rise out of
   * it, and the ROLE/TIMELINE/PLATFORM row moved out of the card into its own
   * row beneath. Everything stays left-aligned. Omit for the default.
   */
  heroLayout?: "statement";
  /** Live-product link for the hero's icon button. Omit and the button is inert. */
  /**
   * Puts the statement hero on the same white card as the rest of the page,
   * with the image running into the card's clipped bottom edge. Without it the
   * hero sits straight on the canvas grey.
   */
  /**
   * "card" gives the statement hero the same white card, padding and image
   * treatment as the default hero — the one the older cases use.
   */
  heroSurface?: "card";
  /**
   * "top" renders the card image at full width from the top of the slot and
   * lets the slot's bottom edge crop it. The default contains the whole screen.
   */
  cardImageFit?: "top";
  /**
   * "sections" swaps the scroll-linked reveal for a once-only intersection
   * reveal across the whole page. Opt-in so the other studies keep theirs.
   */
  revealStyle?: "sections";
  heroLink?: string;
  /**
   * Hides the hero's link button without removing it. The anchor and its href
   * stay in the markup — delete this one field from a case to show it again.
   */
  heroLinkHidden?: boolean;
  /** Accessible label for that link. Falls back to "Visit <name>". */
  heroLinkLabel?: string;
  /**
   * Screens for the full-bleed marquee under the hero text. When present the
   * marquee replaces the hero image in the statement layout; `hero` is still
   * used for the /work card and the og:image.
   *
   * Real intrinsic dimensions travel with each screen, so a re-export at a
   * different size only needs its numbers updated here — no component change.
   */
  heroScreens?: CaseImage[];
  /** A labelled intro block directly after the hero, standing in for Overview. */
  introSection?: IntroSection;
  /** Ordered typed blocks, rendered after `introSection` in place of the
   *  default problem/approach/solution/outcome skeleton. */
  sections?: CaseSection[];
  problem: {
    /** Small label above the section. Defaults to "The Problem". */
    label?: string;
    statement: string;
    /** Paragraphs after the highlight. A bare string stays one paragraph. */
    support: string | string[];
    /** One marker-pen line, between the statement and its support. */
    highlight?: string;
    /** Chip fill for `highlight`. Without one the chip keeps Msool's purple. */
    highlightFill?: string;
    /** Small cards at the foot of the section. */
    segments?: SegmentGroup;
  };
  /** Renders every section label as a small uppercase eyebrow. */
  labelStyle?: "eyebrow";
  /** Outcome figures use the dedicated `stat` size instead of `title`. */
  statScale?: "large";
  /** "grid" lays the approach out 3-up instead of as a vertical stack. */
  approachLayout?: "grid";
  /** One line under the section label, above the steps. */
  approachLead?: string;
  approach: ApproachStep[];
  /** "rows" alternates numbered text/screen rows instead of the default flow. */
  solutionLayout?: "rows";
  /** One line under the section label, above the blocks. */
  solutionLead?: string;
  solution: SolutionBlock[];
  /** A labelled block after The Solution, before the outcome. */
  outroSection?: IntroSection;
  /** `stats` is omitted where there are no figures worth showing. */
  outcome: {
    stats?: { value: string; label: string }[];
    /** Paragraphs. A bare string stays one paragraph. */
    body: string | string[];
    /** Solid band fill in the case's own colour. With it the section takes
     *  the Banzeeni Outcome band's treatment: white eyebrow, small body. */
    background?: string;
    /** Reflection closer under the body, 1.3× body, white. */
    closing?: string;
  };
};

/** The mockups are all exported at this size; screens will be too. */
const SCREEN = { width: 1706, height: 1311 };

/** WatPay's dark band fill, sampled from the product's footer and closing CTA.
 *  Shared by The Constraint and The Outcome so the two bands always match. */
const WATPAY_DARK = "#1E1736";

const PLACEHOLDER_META = {
  role: "Product Designer",
  timeline: "2023",
  platform: "Web & Mobile",
};

/** Same shape for every project until the real narratives arrive. */
function placeholderBody(
  project: string,
): Omit<CaseStudy, "slug" | "name" | "tagline" | "hero"> {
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
        images: [
          { src: null, alt: `${project} — first key screen`, ...SCREEN },
        ],
      },
      {
        title: "Second key screen",
        body: "Placeholder — the next significant piece of the flow, and what it solves for the user.",
        images: [
          { src: null, alt: `${project} — second key screen`, ...SCREEN },
        ],
      },
      {
        title: "Third key screen",
        body: "Placeholder — a final area of the product, closing out the story of how the solution fits together.",
        images: [
          { src: null, alt: `${project} — third key screen`, ...SCREEN },
        ],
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
const rawCases: CaseStudy[] = [
  {
    slug: "watpay",
    name: "WatPay",
    descriptor: "Digital banking app · UAE",
    tagline:
      "Four financial products in one app, behind a single identity check.",
    // The card keeps its own line — the card and the hero must not read the same.
    cardLabel: "From transfers to total control",
    // Section labels as eyebrows, as on /msool and /banzeeni.
    labelStyle: "eyebrow",
    meta: {
      role: "Product Designer",
      timeline: "Oct 2021 – May 2022",
      platform: "Web & Mobile",
    },
    description:
      "WatPay case study — designing a unified fintech platform for accounts, cards, and crypto, from research to shipped product.",
    hero: {
      src: "/cases/watpay.png",
      alt: "WatPay — payments platform shown on tablet and phone",
      // The 2026-09-08 export's own pixel size (was 1706 × 1311; same aspect).
      width: 1280,
      height: 983,
    },
    // Opens with the labelled intro block, so the label sits in the 120px
    // eyebrow column exactly as on /msool and /banzeeni.
    introSection: {
      label: "Where it started",
      body: [
        "WatPay is a payment app for people and small businesses moving money across borders — transfers, multi-currency accounts, cards and crypto in one place.",
        "It started as a money-transfer service and grew from there. I was on the project from the start, in October 2021, as a product designer.",
        "I worked on this as part of the product team, across research, flows, wireframes and final UI for both the mobile app and the web platform.",
      ],
      // TODO: the four quotes are placeholders — replace with the real
      // interview quotes before this page is shared. Names and roles are
      // from the original research.
      quotes: {
        label: "What people told us",
        items: [
          {
            name: "Naya Thompson",
            role: "Freelancer, paid in two currencies",
            quote:
              "I gave them my passport when I opened the account. Why again for a card?",
          },
          {
            name: "Liam Carter",
            role: "Frequent remitter",
            quote:
              "I have three apps for money and none of them talk to each other.",
          },
          {
            name: "Michael Al-Mansoori",
            role: "Small business owner",
            quote: "I started the business account and gave up halfway.",
          },
          {
            name: "Adam Sinclair",
            role: "First-time crypto buyer",
            quote: "I didn't know if it was approved or still waiting.",
          },
        ],
      },
      scopeLabel: "Scope",
      scope: [
        "Research",
        "Mobile app",
        "Web platform",
        "KYC & KYB flows",
        "Design system",
      ],
    },
    // Between The Solution and The Outcome: the same labelled block as the
    // intro, closing on a reflection line.
    outroSection: {
      label: "What testing changed",
      body: [
        "We ran usability sessions on business onboarding with a clickable prototype, watching participants attempt the flow end to end. It was the longest flow in the product — seven sections and roughly forty screens — so it was the one most likely to break, and the one most worth testing first.",
        "Verification lived outside the app. Someone signing up was sent to a separate identity service to prove who they were, then sent back. In testing that hand-off was where people stopped: they had left WatPay, and they were not sure they were still signing up.",
        "I brought verification inside. Personal and business checks became steps in onboarding rather than a detour out of it: the same header, the same progress dots, the same Save & Exit. That continuity is what made a single gate possible at all.",
      ],
      closing:
        "Verify once only works if the verifying happens where the person already is.",
    },
    // The constraint band stands in for the problem card, so the card is left
    // empty and the page skips it.
    sections: [
      {
        kind: "thesis",
        heading: "The constraint",
        statement: "Verify once. Every product after that just opens.",
        body: "Each product WatPay added arrived with its own sign-up.",
        pill: [
          "Do I have to send my ID again?",
          "Why is this a different form?",
        ],
        bodyAfter:
          "Accounts, cards, crypto and multi-currency wallets each carry their own regulatory checks. We built one verification path that individuals and businesses both enter, and opened each product against what had already been proven rather than asking again.",
        background: WATPAY_DARK,
        accent: "#D6CCFF",
        eyebrowWhite: true,
        statementMark: "Verify once.",
        markFill: "#E2FF85",
        markInk: "#241147",
      },
    ],
    problem: { statement: "", support: "" },
    approach: [
      {
        title: "Core structure",
        body: "Sign-up forks in two. A personal account needs ten screens; a business account needs forty across seven sections. Mapping it showed both paths had to land on one verified state, or every product downstream would ask again.",
        image: {
          src: "/cases/watpay/sitemap.png",
          alt: "WatPay site map — accounts, crypto, transactions, cards and vaults, each branching into detail and creation screens",
          // The current export's own pixel size.
          width: 2112,
          height: 1428,
        },
      },
      {
        title: "Sketching first",
        body: "Rough flows on paper first, so structure could be argued over and thrown away cheaply. The sketches carry an early navigation that later changed — cheaper to find on paper than in build.",
        image: {
          src: "/cases/watpay/sketches.png",
          alt: "Hand-drawn wireframe sketches of the home, cards, stocks and spaces screens",
          width: 2272,
          height: 1761,
        },
      },
      {
        title: "Design system",
        body: "One kit ran the whole platform. The same tab bar, cards, rows and sheets carried accounts, crypto, cards and verification, so adding a product meant assembling it rather than drawing it. That is why forty business verification screens were possible in eight months.",
        image: {
          src: "/cases/watpay/design-system.png",
          alt: "WatPay design system board — colour, type, tab bar, cards, rows and sheets shared across the app and web platform",
          width: 3564,
          height: 1970,
        },
      },
    ],
    // Each block reads one board. Until the file exists under /public the
    // page renders an empty tile of the same width in its place (see the
    // existence check in app/[slug]/page.tsx). The declared sizes are 16:10
    // placeholders — TODO: set each to the export's real pixel size once it
    // lands.
    solution: [
      {
        title: "Home & navigation",
        body: "The balance leads, and the three tabs above it — accounts, crypto, cards — put every product one tap from the top of the screen. Scrolling drops the header and keeps the tab bar, so recent transactions and total wealth arrive without losing your place.",
        screenLabels: ["Home", "Home, scrolled"],
        layout: "pair",
        images: [
          {
            src: "/cases/watpay/home-1.png",
            alt: "WatPay home screen — balance-first account card with the accounts, crypto and cards tabs above it",
            width: 780,
            height: 1688,
          },
          {
            src: "/cases/watpay/home-2.png",
            alt: "WatPay home screen scrolled — header dropped, tab bar kept, recent transactions and total wealth",
            width: 780,
            height: 1688,
          },
        ],
      },
      {
        title: "One gate, two paths",
        body: "Personal verification is ten screens: choose a type, pick a document, capture it, prove you are live. Business is forty across seven sections, from significant parties to uploaded certificates. Both paths end in the same verified state, and every product downstream reads only that.",
        screenLabels: ["Choose a type", "Personal", "Business"],
        layout: "pair",
        images: [
          {
            src: "/cases/watpay/verification-choose.png",
            alt: "WatPay verification — choosing between a personal and a business account",
            width: 780,
            height: 1688,
          },
          {
            src: "/cases/watpay/verification-personal.png",
            alt: "WatPay personal verification — document type, capture and liveness in ten screens",
            width: 780,
            height: 1688,
          },
          {
            src: "/cases/watpay/verification-business.png",
            alt: "WatPay business verification — seven sections from significant parties to uploaded certificates",
            width: 780,
            height: 1688,
          },
        ],
      },
      {
        title: "Crypto as another balance",
        body: "Crypto is not a separate product here. It sits behind the same verification, in the same wallet, moving through the same transaction list as fiat. Buying Bitcoin uses the pattern you already learned adding dollars, so nothing new has to be explained.",
        screenLabels: ["Portfolio", "Coin detail", "Buy"],
        layout: "pair",
        images: [
          {
            src: "/cases/watpay/crypto-portfolio.png",
            alt: "WatPay crypto portfolio — holdings listed as balances beside fiat",
            width: 780,
            height: 1688,
          },
          {
            src: "/cases/watpay/crypto-detail.png",
            alt: "WatPay coin detail — price history and the buy and sell actions",
            width: 780,
            height: 1688,
          },
          {
            src: "/cases/watpay/crypto-buy.png",
            alt: "WatPay buy flow — amount entry using the same pattern as adding fiat",
            width: 780,
            height: 1688,
          },
        ],
      },
      {
        title: "Cards, virtual and physical",
        body: "Virtual, physical or single-use, issued from the same sheet. Spending limits, PIN, freeze and terminate all sit in one settings screen rather than scattered through menus, so a card can be stopped in two taps from the card itself.",
        screenLabels: [
          "Choose a card",
          "Card detail",
          "Spending limit",
          "Freeze or terminate",
        ],
        layout: "pair",
        images: [
          {
            src: "/cases/watpay/cards-choose.png",
            alt: "WatPay card sheet — choosing a virtual, physical or single-use card",
            width: 780,
            height: 1688,
          },
          {
            src: "/cases/watpay/cards-detail.png",
            alt: "WatPay card detail — the card with its settings in one place",
            width: 780,
            height: 1688,
          },
          {
            src: "/cases/watpay/cards-limit.png",
            alt: "WatPay spending limit — setting a limit on the card itself",
            width: 780,
            height: 1688,
          },
          {
            src: "/cases/watpay/cards-terminate.png",
            alt: "WatPay freeze or terminate — stopping a card in two taps",
            width: 780,
            height: 1712,
          },
        ],
      },
    ],
    outcome: {
      body: "Two account types, one verification gate, and four products behind it — accounts, cards, crypto and multi-currency wallets — designed for iOS, Android and web from a single component kit. Every product opened against the same verified state, so nothing downstream asked a person to prove themselves twice.",
      closing: "Four products, one identity. The hard part was never the four.",
      background: WATPAY_DARK,
    },
  },
  {
    slug: "aesthetic-me",
    name: "Aesthetic Me",
    status: "live",
    descriptor: "Beauty marketplace & clinics · UAE",
    tagline:
      "Shopping, skin analysis and doctor bookings, designed as one journey.",
    cardLabel: "From guesswork to the right fit",
    meta: {
      role: "Product Designer",
      timeline: "Oct 2021 – Jun 2022",
      platform: "Web, Mobile & Dashboards",
    },
    description:
      "Aesthetic Me case study — designing a UAE beauty marketplace where shoppers analyse their skin, buy products and book clinic treatments, across web, mobile and four role dashboards.",
    hero: {
      src: "/cases/aesthetic-me.png",
      alt: "Aesthetic Me web storefront with AI search, and the app home, shown on tablet and phone.",
      width: 1707,
      height: 1311,
    },
    // The WatPay opener: white card, 120px eyebrow column, one Scope row under
    // a divider. No quote block on this case.
    introSection: {
      label: "Where it started",
      body: [
        "Aesthetic Me is a UAE beauty marketplace — skincare and makeup from brands and independent sellers, plus clinics and doctors offering treatments like fillers.",
        "It was built from scratch. Early research into how people buy beauty online pointed to three problems: too many choices, little trust in product information, and no easy way to reach expert advice.",
        "Inside the product team, I worked across research, flows, final UI and usability testing — for the web platform, the mobile app and four role dashboards.",
      ],
      scopeLabel: "Scope",
      scope: [
        "Research",
        "Web platform",
        "Mobile app",
        "Role dashboards",
        "AI & booking flows",
        "Design system",
      ],
    },
    // The Msool hero exactly: white card, statement layout, eyebrow labels.
    heroLayout: "statement",
    heroSurface: "card",
    labelStyle: "eyebrow",
    statScale: "large",
    // The sections after this one are still empty, so each one's own gate
    // skips it. The written sections that used to sit here are in git, f64a845.
    // The Msool "The bet" card exactly: dark surface, statement, chip, support
    // paragraphs, then the segments row under its own eyebrow.
    problem: {
      label: "The rule",
      statement:
        "First answer \u201Cwill this suit me?\u201D Then let people buy.",
      highlight: "Advice first. Basket second.",
      // Aesthetic Me's own violet, shared with the solution chips.
      highlightFill: "#6967E8",
      support: [
        "Shoppers weren't short of products. They were short of answers — and the people who could give them, doctors and clinics, usually sat outside the store.",
        "So we designed every part of the platform to answer before it sells — skin analysis, search in plain words, photo reviews, and doctors you can book next to the product.",
      ],
      segments: {
        heading: "Who it's for",
        items: [
          { label: "Shopper", line: "Unsure what suits their skin." },
          { label: "Seller", line: "Brands listing their products." },
          { label: "Clinic & doctor", line: "Treatments and bookings." },
        ],
        note: "One platform for all three. What changes is what each one sees.",
      },
    },
    approach: [
      {
        title: "Mapping every side",
        body: "The shopper side and four dashboards had to share one structure. Mapping every section showed where they meet — a shopper's booking lands with the clinic and the doctor — and that hand-off set the order of both medical dashboards.",
        image: {
          src: "/cases/aesthetic-me/structure.png",
          alt: "Aesthetic Me structure map: the shopper side, clinic, doctor, seller and admin dashboards, with one consultation booking highlighted across shopper, clinic and doctor.",
          width: 2112,
          height: 1428,
        },
      },
      {
        title: "One kit, three surfaces",
        body: "One kit ran the web store, the app and the dashboards — the same palette, black primary button, inputs and status pills — so a clinic dashboard feels like part of the store a shopper uses, not a separate tool.",
        image: {
          src: "/cases/aesthetic-me/design-system.png",
          // TODO: the brief's alt text was cut off mid-sentence. This stands in
          // until the real line lands.
          alt: "Aesthetic Me design system board — palette, type, black primary button, inputs and status pills, shared across the web store, the app and the dashboards.",
          width: 3564,
          height: 1900,
        },
      },
    ],
    // Msool's rows layout: numbered text beside a 4:3 screen card, sides
    // alternating from lg. Blocks 02-05 drop in as further entries — the
    // numbering, the alternating side and the spacing all follow the array.
    solutionLayout: "rows",
    solution: [
      {
        title: "Know your skin first",
        body: "Before a single product, a shopper can find out what their skin needs. A seven-question quiz or a guided selfie — lighting, angle and face position checked live — returns the concerns that matter, each rated on a scale from good to severe.",
        highlight: "No guessing what your skin needs.",
        highlightFill: "#6967E8",
        images: [
          {
            src: "/cases/aesthetic-me/solution-01.png",
            alt: "Aesthetic Me skin analysis: a seven-question skin quiz on web, a guided selfie with lighting, angle and position checks, and the results screen rating each skin concern from good to severe.",
            // Transparent 4:3 export, sized like Msool's solution images so the
            // grey panel reads as the space around the screens.
            width: 2880,
            height: 2048,
          },
        ],
      },
      {
        title: "Search in your own words",
        body: "The search bar takes the way people actually talk: \u201CI have greasy hair\u201D, \u201Cpalette with light colours\u201D. On the results page, an assistant answers follow-up questions, such as showing alternatives to a product, so a shopper can narrow down without starting a new search.",
        highlight: "Ask it the way you'd ask a friend.",
        highlightFill: "#6967E8",
        images: [
          {
            src: "/cases/aesthetic-me/solution-02.png",
            alt: "Aesthetic Me web search results for \u201Cpalette with light colours\u201D: eye shadow palettes filtered by type, price in AED and brand, with the AI Assistant suggesting palettes in lighter shades.",
            width: 2880,
            height: 2048,
          },
        ],
      },
      {
        title: "A product page that settles doubt",
        body: "Doubt shows up on the product page, so the answers sit there too: recent reviews right under the description, and one tap away, a rating breakdown that shows more than an average and reviews other shoppers have marked as helpful.",
        highlight: "Read what buyers said first.",
        highlightFill: "#6967E8",
        images: [
          {
            src: "/cases/aesthetic-me/solution-03.png",
            alt: "Aesthetic Me product page for U Beauty The SUPER Intensive Face Oil, priced in AED with recent reviews under the description, next to the full reviews panel with a rating breakdown and a helpful vote.",
            width: 2880,
            height: 2048,
          },
        ],
      },
      {
        title: "Treatments that come with a doctor",
        body: "Fillers can't be sold like lipstick. On a treatment product, the shopper chooses between buying it and booking an appointment, then picks a verified doctor or clinic on a map — and the product ships straight to them, not to the shopper's door.",
        highlight: "The filler ships to the doctor.",
        highlightFill: "#6967E8",
        images: [
          {
            src: "/cases/aesthetic-me/solution-04.png",
            alt: "Aesthetic Me filler product page for Profhilo H+L with the Make an appointment option selected, next to the Select a doctor screen with a map, a list of verified doctors and Dr. Robert Fox selected.",
            width: 2880,
            height: 2048,
          },
        ],
      },
      {
        title: "One booking, every side",
        body: "The same appointment shows up wherever it matters. The clinic sees patient, doctor and time together; the doctor sees their own day on a calendar. Every role gets the same frame with only its own content inside, so nobody works in a dashboard built for someone else.",
        highlight: "One frame, each role's own view.",
        highlightFill: "#6967E8",
        images: [
          {
            src: "/cases/aesthetic-me/solution-05-v2.png",
            alt: "Aesthetic Me clinic dashboard for March 2022: doctors, upcoming appointments, patients and revenue, a patients chart, and today's appointment list starting with Mariam K. and Dr. Robert Fox for dermal fillers.",
            width: 2880,
            height: 2048,
          },
        ],
      },
    ],
    // The Msool closer: same labelled block as the intro, with a reflection
    // line at 1.3x body under the paragraphs.
    outroSection: {
      label: "What testing changed",
      body: [
        "We tested the online skin test with real users before it was built. It had to be right first, because everything after it — the routine, the products, the booking — started from its result.",
        "Three things went wrong. Selfies came back dark or tilted, so the analysis couldn't be trusted. Some people didn't want to use the camera at all. And people who got a result stopped there, with no idea what to do next.",
        "The selfie screen now checks lighting, angle and face position live, before the photo is taken. A seven-question quiz became the way in for anyone who'd rather skip the camera. Every result now ends with a next step: a routine and matching products, makeup to try on virtually, or a consultation with a doctor.",
      ],
      closing: "A result is only useful if it tells you what to do next.",
    },
    outcome: {
      stats: [
        { value: "3", label: "surfaces designed" },
        { value: "4", label: "role dashboards" },
        { value: "1", label: "design system" },
      ],
      body: [
        "A beauty marketplace, a skin test and clinic bookings, designed as one journey across a web store, a mobile app and four role dashboards, all from a single design system. A shopper could find out what suits their skin, buy it, and book the doctor who applies it, without ever leaving the platform.",
        "Every screen answered the same question first: will this suit me?",
      ],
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
  {
    slug: "msool",
    name: "Msool",
    descriptor: "Property management SaaS · Saudi Arabia",
    tagline:
      "Owning the bet that turned a management tool into a booking business.",
    // Card length — the full tagline wraps to three lines in a card and makes
    // that row taller than the rest of the grid.
    cardLabel: "From management tool to booking business",
    meta: {
      role: "Product Owner",
      timeline: "May – Sep 2026",
      platform: "Web & Mobile",
    },
    description:
      "Msool case study — turning a bilingual property management platform into a booking business, with a free direct booking site for every host and a 4% per-booking commission.",
    hero: {
      src: "/cases/msool-card.png",
      alt: "Msool direct booking website for a host, shown on tablet and phone.",
      width: 1280,
      height: 983,
    },
    heroLayout: "statement",
    heroSurface: "card",
    revealStyle: "sections",
    heroLink: "https://app.msool.io/start",
    // Hidden for now. Delete this line to bring the button back.
    heroLinkHidden: true,
    heroLinkLabel: "Open the Msool direct booking signup, opens in a new tab",
    labelStyle: "eyebrow",
    statScale: "large",
    // No `overview` — this case opens with a labelled intro block instead.
    introSection: {
      label: "Where it started",
      body: [
        "I joined Msool in March 2025 as Senior Product Designer. By May 2026 I was writing the requirements and making the product calls, and the title changed to Product Owner.",
        "Msool is a bilingual Arabic/English property management platform for short-term rental hosts in Saudi Arabia and the wider Gulf — calendars, bookings, guest messages, channels, teams.",
        "Client feedback kept circling the same thing — commission — so we studied the market — how hosts actually get their bookings, and what the alternatives were charging them. It lined up: hosts were paying commission on bookings they had already won. That became the freemium bet.",
        "This case follows that initiative, which I own end to end — from the first market study through launch and the work that followed.",
      ],
      scopeLabel: "Scope",
      scope: [
        "Product strategy",
        "Prioritisation",
        "Business rules",
        "Requirements & specs",
        "Product design",
        "UAT & release",
        "Post-launch feedback",
      ],
    },
    problem: {
      label: "The bet",
      statement:
        "Give every host a free booking website. Earn only when a booking happens.",
      highlight: "Free to start. 4% per booking.",
      support: [
        "Guests were already messaging hosts directly. Hosts were sending them to an OTA to finish the booking, paying commission on a relationship they built themselves.",
        "A free branded booking site for every host, plus the dashboard to run it — calendar, reservations, properties, payouts. 4% per booking. Paid plans for hosts who outgrow free.",
      ],
      segments: {
        heading: "Who it's for",
        items: [
          {
            label: "Individual host",
            line: "1–3 units. Already taking direct bookings.",
          },
          {
            label: "Professional host",
            line: "4–20 units. Upgrades for channels.",
          },
          { label: "Property manager", line: "20+ units. Full platform." },
        ],
        note: "Every host starts free. The difference is what they need next.",
      },
    },
    approachLayout: "grid",
    approachLead:
      "Every feature ran the same loop. Referral rewards, a guest portal rebuild and an AI layer were all shaped and all deferred — none of them created a booking, and bookings were the only thing V1 was measured on.",
    approach: [
      {
        title: "Analyse",
        body: "Client feedback synthesis and a competitor teardown. Free was opened to every host regardless of size — the segments differ in where they go next, not in where they start.",
      },
      {
        title: "Document",
        body: "The rules before the screens. Invoicing, commission at 4%, VAT on top, and what happens to the money when a guest cancels. Written once in Notion, argued once, then settled — the single reference for design, engineering and QA.",
      },
      {
        title: "Design",
        body: "A 9-step onboarding wizard that ends with a live booking site and a shareable landing page. Bilingual, RTL first, live preview at every step, and a recovery email at each drop-off point so a host who leaves halfway comes back to where they stopped.",
      },
      {
        title: "Hand off",
        body: "Jira stories written numbers-first: a worked example with real figures, then the rules, then acceptance criteria. Epics stay open until testing signs them off — I close them, not the team.",
      },
      {
        title: "Test",
        body: "Usability testing on the onboarding wizard, then UAT against the spec. Bugs triaged by real impact, not by who reported them.",
      },
      {
        title: "Launch",
        body: "Ship, collect post-launch feedback, and feed it into the next cycle. The loop doesn't end at release.",
      },
    ],
    solutionLayout: "rows",
    solutionLead: "Five decisions that turned the bet into a product.",
    solution: [
      {
        title: "From signup to a live site",
        body: "Nine steps, and the host ends with a working booking page on their own subdomain. Language, identity, style, contact, then their first property. A live preview updates as they go, so they always know what they're building.",
        highlight: "Live before they've paid anything.",
        images: [
          {
            src: "/cases/msool-solution-01.png",
            alt: "Msool onboarding step 8 — add your first property, with the live preview updating alongside the form",
            // Transparent PNG with its own rounded corners, so the grey panel
            // shows through them. Not `framed` — the site's own 12px radius
            // clips only transparent pixels here, so the two never fight.
            width: 2880,
            height: 2048,
          },
        ],
      },
      {
        title: "A page for the bio, not the browser",
        body: "Hosts don't send links to websites. They send links from social profiles. So onboarding also produces a landing page: identity, tagline, contacts, and their properties as cards. It's the first thing a host shares and the first thing a guest sees.",
        highlight: "Their audience becomes the channel.",
        images: [
          {
            src: "/cases/msool-solution-02.png",
            alt: "Msool host landing page on desktop — identity, social links, and four property cards",
            // Transparent 4:3 export with the phone already centred in it, so
            // the grey card reads as the space around the screen.
            width: 2880,
            height: 2048,
          },
        ],
      },
      {
        title: "A money model with one source of truth",
        body: "Commission at 4%, VAT added on top, and every invoice issued under Msool's name. The host wallet shows what came in, what Msool took, and what's owed — with the same numbers the backend calculated. No client-side maths anywhere.",
        highlight: "Every figure comes from one formula.",
        images: [
          {
            src: "/cases/msool-solution-03.png",
            alt: "Msool host wallet — net payable, next transfer date, and the earnings breakdown at 4% commission",
            // Transparent PNG — the grey card reads through the corners, so the
            // site's own radius clips nothing visible.
            width: 2880,
            height: 2048,
          },
        ],
      },
      {
        title: "Verification that gates bookings, not signups",
        body: "Permits are a regulatory requirement. Verification stays optional during setup, so nothing blocks a host from finishing. But a property can't publish or take a booking until its permit clears — checked live against the regulator's API, with four states surfaced across the dashboard.",
        highlight: "Optional to start. Required to earn.",
        images: [
          {
            src: "/cases/msool-solution-04.png",
            alt: "Msool properties table with the verification banner and four permit states",
            width: 2880,
            height: 2048,
          },
        ],
      },
      {
        title: "Plans, shaped",
        body: "Freemium only works if there's somewhere to go next. I shaped the upgrade path — what stays free, what unlocks, and how a host discovers the limit without hitting a wall.",
        highlight: "Shaped, not shipped.",
        images: [
          {
            src: "/cases/msool-solution-05.png",
            alt: "Msool plans page — Free, Premium and Full, with Free as the current plan",
            width: 2880,
            height: 2048,
          },
        ],
      },
    ],
    outroSection: {
      label: "What testing changed",
      body: [
        "I tested every flow against the acceptance criteria and tiered what came back — payment and booking data first, cosmetic last. Three guest emails got cut because they only repeated what the screen already said.",
        "One thing I got wrong: when a payment link expired, the booking was being cancelled outright and the dates released. A host could lose a real reservation because a guest was slow to pay. An expired link is a payment problem, not a booking decision — so the booking now moves to expired, and the dates stay held until the host decides.",
      ],
      closing:
        "Get those rules right and the screens almost design themselves.",
    },
    outcome: {
      // PLACEHOLDER FIGURES — layout check only, not real numbers. Replace
      // before this case is published.
      stats: [
        { value: "47", label: "websites created" },
        { value: "128", label: "direct bookings" },
        { value: "83", label: "properties published" },
      ],
      body: [
        "Success was defined before anything shipped: bookings created, not signups. Websites created was the leading indicator we watched for drop-off, but a website that never takes a booking earns nothing — so it was never the goal.",
        "Msool now earns when hosts earn. Every rule above was written once and holds across invoicing, cancellation, wallet, and upgrade.",
      ],
    },
  },
  {
    slug: "banzeeni",
    name: "Banzeeni",
    descriptor: "On-demand fuel delivery · Iraq",
    tagline:
      "Two live apps in Iraq, rebuilt around one rule: one decision per screen.",
    // The full tagline runs to four lines on a card and pushes the row taller
    // than the others; this is the first clause of it, at card length.
    cardLabel: "From two apps to one system",
    meta: {
      role: "Senior Product Designer",
      timeline: "Feb – Oct 2023",
      platform: "iOS, Android & Web",
    },
    description:
      "Banzeeni case study — two live apps in Iraq, rebuilt around one rule: one decision per screen, with a new design system across three languages and both directions.",
    // Card image only — the case page itself opens with `heroScreens`, so this
    // never renders there. A landscape cover, so the card fills its 4:3 box the
    // way the others do rather than showing one portrait screen on its own.
    hero: {
      src: "/cases/banzeeni/cover-v2.png",
      alt: "Banzeeni customer app and pilot app home screens, shown on two phones.",
      width: 1200,
      height: 922,
    },
    heroLayout: "statement",
    labelStyle: "eyebrow",
    heroScreens: [
      {
        src: "/cases/banzeeni/hero/customer-home-v2.png",
        alt: "Banzeeni customer home screen",
        width: 780,
        height: 1688,
      },
      {
        src: "/cases/banzeeni/hero/pilot-home.png",
        alt: "Banzeeni pilot home screen",
        width: 780,
        height: 1688,
      },
      {
        src: "/cases/banzeeni/hero/fuel-amount.png",
        alt: "Banzeeni fuel type and amount screen",
        width: 780,
        height: 1688,
      },
      {
        src: "/cases/banzeeni/hero/pilot-track.png",
        alt: "Banzeeni pilot on the way screen",
        width: 780,
        height: 1688,
      },
      {
        src: "/cases/banzeeni/hero/customer-track.png",
        alt: "Banzeeni customer tracking the pilot screen",
        width: 780,
        height: 1688,
      },
      {
        src: "/cases/banzeeni/hero/transport.png",
        alt: "Banzeeni choose your ride screen",
        width: 780,
        height: 1688,
      },
      {
        src: "/cases/banzeeni/hero/qr-code.png",
        alt: "Banzeeni customer QR code screen",
        width: 780,
        height: 1688,
      },
      {
        src: "/cases/banzeeni/hero/mechanic-home.png",
        alt: "Banzeeni mechanic home screen",
        width: 780,
        height: 1688,
      },
      {
        src: "/cases/banzeeni/hero/wallet.png",
        alt: "Banzeeni wallet payment screen",
        width: 780,
        height: 1688,
      },
    ],
    introSection: {
      label: "Where it started",
      body: [
        "When I joined in February 2023, Banzeeni already had two live apps and a website: a customer app for ordering fuel and car services, and a driver app for the people delivering them.",
        "Interviews and store reviews said the same thing — the flows were hard to follow. The drivers struggled most: often older, under time pressure, and not comfortable with apps.",
        "I was brought in to redesign both apps and the website from the ground up. That redesign took six months. I stayed two years, through build, handoff, and the work that followed.",
      ],
      gallery: {
        caption: "The customer app when I joined",
        body: "A map with two products floating on it, three steps stacked in one sheet, and English options inside an Arabic form.",
        items: [
          {
            image: {
              src: "/cases/banzeeni/before/old-02.png",
              alt: "Old customer app — order sheet with validation error",
              width: 780,
              height: 1688,
            },
          },
          {
            image: {
              src: "/cases/banzeeni/before/old-03.png",
              alt: "Old customer app — add vehicle form",
              width: 780,
              height: 1688,
            },
          },
        ],
      },
      quotes: {
        label: "What people told us",
        items: [
          "It takes too long to refuel during working hours.",
          "I wish I didn't have to visit a fuel station myself.",
          "I hate switching between ride apps and fuel loyalty apps.",
          "I want fuel delivery after midnight, but most companies are closed.",
        ],
        note: "Three of the four are about time and place. The fourth is about too many apps. That became the brief: one app, any hour, no station.",
      },
    },
    sections: [
      {
        kind: "personas",
        heading: "Who I designed for",
        intro:
          "Three kinds of customers, and the person on the other end of every order.",
        cards: [
          {
            quote:
              "Refuelling eats my morning, and ride prices jump when I need one.",
            name: "Omar, 34",
            role: "Office worker",
          },
          {
            quote: "I won't go to a station alone at night.",
            name: "Salma, 28",
            role: "Freelancer",
          },
          {
            quote: "I can't leave the route to fill up between runs.",
            name: "Youssef, 40",
            role: "Courier",
          },
        ],
        spotlight: {
          eyebrow: "The other user",
          quote: "I've got gloves on and a customer waiting.",
          name: "Karwan, 45 · Pilot, fuel delivery",
          body: "He works outdoors, under time pressure, often with gloves on. He's the reason the driver side shows one job, one status, one button at a time.",
        },
        closingLabel: "What I benchmarked",
        closing:
          "I benchmarked Cafu for fuel delivery, and Careem and Grab for ride-hailing. Careem is the one people in Erbil already use, so its ordering → dispatch → tracking → rating loop set the shape customers would expect.",
        closingReflection:
          "What none of them had was a driver side built for people handling fuel in the field. That became the harder half of the work.",
        brief: {
          heading: "What I was solving for",
          items: [
            "Make ordering fuel as easy as ordering a taxi, for people who had never done it in an app.",
            "Seven services in one app without it becoming seven apps.",
            "A driver side that works in the field: gloves, sun, time pressure, low comfort with apps.",
            "Three languages, two directions, two modes — without designing everything three times.",
          ],
        },
      },
      {
        kind: "thesis",
        heading: "The rule",
        statement: "One decision per screen. Every service is a step flow.",
        body: "The old app asked for everything at once.",
        pill: ["Where do I put the pin?", "What do I press next?"],
        bodyAfter:
          "The redesign asks one question, confirms it, and moves on. Customers always know where they are; pilots always know what to do now. Every one of the seven services uses the same skeleton, so learning one means knowing them all.",
        mark: "one question, confirms it, and moves on",
      },
      {
        kind: "beforeAfter",
        heading: "The home screen, before and after",
        body: [
          "Same job. A starting point instead of a map.",
          "The map moved out of the way. Services are the first thing you see, the order starts with one tap, and your vehicles are already there. Nothing asks for input until you've chosen what you want.",
        ],
        items: [
          {
            image: {
              src: "/cases/banzeeni/before/old-01.png",
              alt: "Banzeeni — customer home screen in 2023",
              width: 780,
              height: 1688,
            },
            caption: "Before",
          },
          {
            image: {
              src: "/cases/banzeeni/hero/customer-home-v2.png",
              alt: "Banzeeni — customer home screen in 2025",
              width: 780,
              height: 1688,
            },
            caption: "After",
          },
        ],
      },
      {
        kind: "scrolly",
        heading: "Fuel delivery, one decision at a time",
        steps: [
          {
            title: "Where",
            body: "Drop the pin or pick a saved place. No street address needed.",
            image: {
              src: "/cases/banzeeni/flow/step-01.png",
              alt: "Banzeeni — fuel delivery step 01, where to deliver",
              width: 780,
              height: 1688,
            },
          },
          {
            title: "Which vehicle",
            body: "Saved vehicles first; add a new one in one form.",
            image: {
              src: "/cases/banzeeni/flow/step-02.png",
              alt: "Banzeeni — fuel delivery step 02, which vehicle",
              width: 780,
              height: 1688,
            },
          },
          {
            title: "Fuel type and amount",
            body: "Type, then litres or full tank. Prices shown before choosing.",
            image: {
              src: "/cases/banzeeni/flow/step-03.png",
              alt: "Banzeeni — fuel delivery step 03, fuel type and amount",
              width: 780,
              height: 1688,
            },
          },
          {
            title: "Payment",
            body: "Wallet, cash, or card. Loyalty points apply here.",
            image: {
              src: "/cases/banzeeni/flow/step-04.png",
              alt: "Banzeeni — fuel delivery step 04, payment",
              width: 780,
              height: 1688,
            },
          },
          {
            title: "Review",
            body: "Fuel price and delivery fee on separate lines, then the total.",
            image: {
              src: "/cases/banzeeni/flow/step-05.png",
              alt: "Banzeeni — fuel delivery step 05, review",
              width: 390,
              height: 844,
            },
          },
          {
            title: "Track",
            body: "Live pilot location, ETA, and a call button. Nothing else.",
            // Same screen as the hero marquee's tracking shot, so it reuses
            // that export rather than carrying a second copy of it.
            image: {
              src: "/cases/banzeeni/hero/customer-track.png",
              alt: "Banzeeni — fuel delivery step 06, track the pilot",
              width: 780,
              height: 1688,
            },
          },
        ],
      },
      {
        kind: "carousel",
        heading: "Same skeleton, seven services",
        body: "Once the fuel flow worked, every other service was the same pattern with different questions in the middle.",
        eyebrow: "The one step that changes",
        items: [
          {
            name: "Fuel delivery",
            image: {
              src: "/cases/banzeeni/services/service-01.png",
              alt: "Banzeeni — Fuel delivery",
              width: 780,
              height: 1688,
            },
          },
          {
            name: "Stationary",
            image: {
              src: "/cases/banzeeni/services/service-02.png",
              alt: "Banzeeni — Stationary",
              width: 780,
              height: 1688,
            },
          },
          {
            name: "Car wash",
            image: {
              src: "/cases/banzeeni/services/service-03.png",
              alt: "Banzeeni — Car wash",
              width: 780,
              height: 1688,
            },
          },
          {
            name: "Tire change",
            image: {
              src: "/cases/banzeeni/services/service-04.png",
              alt: "Banzeeni — Tire change",
              width: 390,
              height: 844,
            },
          },
          {
            name: "Battery change",
            image: {
              src: "/cases/banzeeni/services/service-05.png",
              alt: "Banzeeni — Battery change",
              width: 780,
              height: 1688,
            },
          },
          {
            name: "Crane",
            image: {
              src: "/cases/banzeeni/services/service-06.png",
              alt: "Banzeeni — Crane",
              width: 780,
              height: 1688,
            },
          },
          {
            name: "Transport",
            image: {
              src: "/cases/banzeeni/services/service-07.png",
              alt: "Banzeeni — Transport",
              width: 780,
              height: 1688,
            },
          },
        ],
      },
      {
        kind: "roles",
        heading: "The other side of the order",
        fanHeading: "Three roles, one shell",
        fanBody:
          "Same nav bar, same card structure, same single primary button — only the job changes.",
        body: "Every customer order lands with someone. The driver app serves three roles from one shell, and each screen shows one primary action at a time.",
        rows: [
          {
            name: "Pilot",
            body: "Delivers fuel and services. Sees the next job, navigates, confirms delivery.",
            images: [
              {
                src: "/cases/banzeeni/hero/pilot-home.png",
                alt: "Banzeeni — pilot home",
                width: 780,
                height: 1688,
              },
              {
                src: "/cases/banzeeni/driver/pilot-track.svg",
                alt: "Banzeeni — pilot navigation and delivery confirmation",
                width: 390,
                height: 844,
              },
            ],
          },
          {
            name: "Stationary",
            body: "Works at a fuel station. Creates an order for a customer via QR or phone number.",
            images: [
              {
                src: "/cases/banzeeni/driver/stationary-home.png",
                alt: "Banzeeni — stationary home",
                width: 780,
                height: 1688,
              },
            ],
          },
          {
            name: "Mechanic",
            body: "Handles internal repair requests raised by pilots on their own vehicles.",
            images: [
              {
                src: "/cases/banzeeni/hero/mechanic-home.png",
                alt: "Banzeeni — mechanic home",
                width: 780,
                height: 1688,
              },
              {
                src: "/cases/banzeeni/driver/mechanic-repair.svg",
                alt: "Banzeeni — mechanic repair request",
                width: 390,
                height: 844,
              },
            ],
          },
        ],
        note: {
          title: "Before the first job",
          body: "Fuel is hazardous cargo, so a vehicle and equipment checklist gates the first job of every shift. It can't be skipped, and it's built as big tappable rows for gloved hands and bright light.",
          image: {
            src: "/cases/banzeeni/hero/checklist.png",
            alt: "Banzeeni — daily safety checklist",
            width: 780,
            height: 1688,
          },
        },
      },
      {
        kind: "blueprint",
        heading: "How the service works",
        body: "The screens are the front stage. Behind them, a service blueprint maps what the customer sees against what has to happen in the operation for a delivery to arrive.",
        lead: "Four bands: what the customer does, what they touch, what the app shows, and what the system does behind it.",
        wide: {
          image: {
            src: "/cases/banzeeni/blueprint/fuel-delivery-blueprint.svg",
            alt: "Banzeeni — service blueprint for fuel delivery",
            width: 2752,
            height: 1401,
          },
        },
        columnsLabel: "What the blueprint settled",
        columns: [
          {
            title: "Nearest certified pilot",
            body: "Orders dispatch to the closest pilot cleared for fuel handling.",
          },
          {
            title: "Zone-based fee",
            body: "The fee is set by delivery zone and shown before the customer confirms.",
          },
          {
            title: "One shared order status",
            body: "The same status moves the customer's tracking screen and the pilot's job screen.",
          },
        ],
      },
      {
        kind: "testing",
        heading: "What testing changed",
        body: "Usability sessions with 10 customers and 5 pilots across fuel delivery, ride-hailing and the wallet. Most of the flow held. What broke was never the structure — it was the defaults and the feedback.",
        workedHeading: "What worked",
        worked: [
          "Reorder in one tap from the last order.",
          "Live pilot tracking felt reassuring.",
          "Safety steps read as professional and built trust.",
        ],
        changedHeading: "Found → changed",
        groups: [
          {
            heading: "Fuel delivery",
            rows: [
              {
                found:
                  "First-time users were unsure about fuel volume — litres vs full tank.",
                changed:
                  "Full tank became the default option, with litres as the alternative.",
              },
              {
                found: "The safety checklist felt like it slowed delivery.",
                changed:
                  "Checklist moved to once per shift instead of once per order.",
              },
              {
                found: "Confirmation page had an unclear price breakdown.",
                changed:
                  "Fuel price and delivery fee split into separate lines above the total.",
              },
            ],
          },
          {
            heading: "Ride-hailing",
            rows: [
              {
                found:
                  "Switching vehicle categories wasn't clear — icons too subtle.",
                changed:
                  "Category selector rebuilt as labelled cards with the price on each.",
              },
              {
                found: "No clear feedback when a promo code applied.",
                changed:
                  "Inline success state with the new total, plus a toast.",
              },
              {
                found: "Cancellation reasons weren't visible after a cancel.",
                changed:
                  "Reason shown on the order card and in the order history.",
              },
            ],
          },
          {
            heading: "Wallet and loyalty",
            rows: [
              {
                found: "Unclear whether cash payments earn points.",
                changed:
                  "“Earns points” label shown on every payment method, including cash.",
              },
            ],
          },
        ],
      },
      {
        kind: "foundations",
        heading: "Foundations",
        body: "There was no design system when I joined. I built one from scratch for mobile and web: type scale, colour tokens, icon set, components, and rules for three languages and two modes.",
        wide: {
          image: {
            src: "/cases/banzeeni/foundations/typography.svg",
            alt: "Banzeeni — type scale",
            width: 1600,
            height: 700,
          },
          caption:
            "One scale across English, Arabic and Kurdish, sized so all three set at the same optical weight.",
        },
        pair: [
          {
            image: {
              src: "/cases/banzeeni/foundations/colors.svg",
              alt: "Banzeeni — colour tokens",
              width: 1200,
              height: 599,
            },
            caption:
              "Five steps per ramp so states could be built from tokens instead of new hex values.",
          },
          {
            image: {
              src: "/cases/banzeeni/foundations/icons.svg",
              alt: "Banzeeni — icon set",
              width: 632,
              height: 455,
            },
            caption:
              "Outline only, single weight, drawn at 24px for gloved taps in daylight.",
          },
        ],
        subheading: "Three languages, two modes",
        subbody:
          "English, Arabic and Kurdish, LTR and RTL, light and dark — one screen, four ways. Every component was built to mirror, and the type scale was tuned so Arabic and Kurdish sit at the same visual weight as English.",
        langs: [
          {
            image: {
              src: "/cases/banzeeni/foundations/lang-en.png",
              alt: "Banzeeni — English",
              width: 780,
              height: 1688,
            },
            caption: "English",
          },
          {
            image: {
              src: "/cases/banzeeni/foundations/lang-ar.png",
              alt: "Banzeeni — Arabic, right to left",
              width: 780,
              height: 1688,
            },
            caption: "Arabic · RTL",
          },
          {
            image: {
              src: "/cases/banzeeni/foundations/lang-ku.png",
              alt: "Banzeeni — Kurdish",
              width: 780,
              height: 1688,
            },
            caption: "Kurdish",
          },
          {
            image: {
              src: "/cases/banzeeni/foundations/lang-dark.png",
              alt: "Banzeeni — dark mode",
              width: 780,
              height: 1688,
            },
            caption: "Dark mode",
          },
        ],
      },
      {
        kind: "wide",
        heading: "The website",
        body: "The same system on the web: the seven services, the same type scale and tokens, and one entry point for downloading either app.",
        wide: {
          // A full-page capture, 13,842px tall. The card shows the top 600px
          // of it and crops the rest, so the declared size matters only for
          // the srcset; the box is capped in the renderer.
          image: {
            src: "/cases/banzeeni/web/website-home-v3.png",
            alt: "Banzeeni — website home page",
            width: 2880,
            height: 13842,
          },
          caption:
            "Home page — the service label cycles through all seven services.",
        },
        closing:
          "Two apps, a website and a design system, handed off in nine months. The rule held: one decision per screen, seven services, three languages, two modes.",
      },
      {
        kind: "outcome",
        heading: "The Outcome",
        body: "Both apps and the website were redesigned end to end on one design system and one flow pattern, then handed off for build. The rebuilt app went live on Google Play and the App Store in July 2026.",
        evidence: {
          href: "https://play.google.com/store/apps/details?id=iq.click.banzeeni",
          label: "Google Play · 27 Jul 2026",
          quote:
            "A fresh start: new design, new features — we've rebuilt our app from the ground up.",
          source: "From the store listing",
        },
        stats: [
          {
            value: "100K+",
            label: "customers",
          },
          {
            value: "200K+",
            label: "services delivered",
          },
        ],
        closing:
          "One rule, seven services, two apps. The system was the deliverable — the screens were just where it showed.",
      },
    ],
    // The default skeleton is unused for this case; `sections` carries it.
    problem: { statement: "", support: "" },
    approach: [],
    solution: [],
    outcome: { body: "" },
  },
];

/**
 * A line should never open with a dash. Every regular space before an em dash
 * becomes a non-breaking one, so the dash always wraps with the word in front
 * of it. Done once here rather than in each component, so every consumer of a
 * case — page, card, metadata — gets it without having to remember.
 */
const NBSP = "\u00A0";
export function tieDashes<T>(value: T): T {
  if (typeof value === "string") return value.replace(/ +—/g, NBSP + "—") as T;
  if (Array.isArray(value)) return value.map(tieDashes) as unknown as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, tieDashes(v)]),
    ) as T;
  }
  return value;
}

export const cases: CaseStudy[] = rawCases.map(tieDashes);

/**
 * Order and membership of the work listings, on /work and the homepage grid.
 *
 * A study left out here keeps its page, its route and its images — it is simply
 * not surfaced in the index. Keep it in `cases` so the route still builds.
 */
// PayFLEX is unlisted for now and Banzeeni has its slot. Both keep their case,
// route and images either way — this array only controls what the index shows.
const LISTED = ["msool", "banzeeni", "watpay", "aesthetic-me"] as const;

export const listedCases: CaseStudy[] = LISTED.map((slug) => {
  const study = cases.find((entry) => entry.slug === slug);
  if (!study) throw new Error(`Listed case "${slug}" is not in cases`);
  return study;
});

/** Listed cases that are live: the ones with a reachable page. */
export const publishedCases: CaseStudy[] = listedCases.filter(
  (study) => study.status !== "in-progress",
);

export function caseBySlug(slug: string) {
  return cases.find((item) => item.slug === slug);
}

/** What search engines and link previews show for a case study page. */
export function caseDescription(study: CaseStudy) {
  return study.description ?? `${study.name} case study — ${study.tagline}.`;
}
