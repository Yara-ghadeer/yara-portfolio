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

export type CaseStudy = {
  slug: string;
  name: string;
  tagline: string;
  meta: { role: string; timeline: string; platform: string };
  hero: CaseImage;
  overview: string[];
  problem: { statement: string; support: string };
  approach: { title: string; body: string }[];
  solution: { title: string; body: string; image: CaseImage }[];
  outcome: { stats: { value: string; label: string }[]; body: string };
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
    tagline: "Fintech payments platform for fiat and digital assets",
    hero: { src: "/cases/watpay.png", alt: "WatPay — payments platform shown on tablet and phone", ...SCREEN },
    ...placeholderBody("WatPay"),
  },
  {
    slug: "payflex",
    name: "PayFLEX",
    tagline: "Multi-currency accounts and cards dashboard",
    hero: { src: "/cases/payflex.png", alt: "PayFLEX — accounts and cards dashboard on desktop and phone", ...SCREEN },
    ...placeholderBody("PayFLEX"),
  },
  {
    slug: "aesthetic-me",
    name: "Aesthetic Me",
    tagline: "Beauty commerce platform with guided product discovery",
    hero: { src: "/cases/aesthetic-me.png", alt: "Aesthetic Me — beauty storefront on tablet and phone", ...SCREEN },
    ...placeholderBody("Aesthetic Me"),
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

/** Wraps around, so the last case points back at the first. */
export function nextCase(slug: string) {
  const index = cases.findIndex((item) => item.slug === slug);
  return cases[(index + 1) % cases.length];
}
