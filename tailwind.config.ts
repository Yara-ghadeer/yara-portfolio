import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F5F5F6",
        ink: "#171717",
        // No flat-black card token on purpose — every black card uses .gradient-card.
        oncard: "#F3F3F3",
        subtle: "#8A8A8A",
        muted: "#9A9A9E",
        line: "#E3E3E5",
        // Statement grey: the hero tagline and pull quotes. Darker than
        // subtle, lighter than ink, so a supporting line reads as one.
        statement: "#3D3D3D",
      },
      fontFamily: {
        sans: ["var(--font-kumbh)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      /**
       * Sizes come from measuring the reference at a 1440px viewport; each vw term
       * is tuned so the clamp lands on that value there and scales down below it.
       * Weights and tracking follow HERO_UPDATE.md v2 — headlines 700 / -0.03em,
       * body 400 / -0.01em. (The reference itself renders 800 / 450 at -1px, i.e.
       * -0.0167em on the 60px headline; the values here are a deliberate choice.)
       *
       *   display   60px / 1.1  / wght 700 / -0.03em
       *   title     48px / 1.1  / wght 700 / -0.03em
       *   subtitle  32px        / wght 700 / -0.03em   (case study names)
       *   name      24px        / wght 400 / -0.01em
       *   body      26px / 36px / wght 400 / -0.01em
       *   micro     18px / 24px / wght 400 / -0.01em
       *   tagline   17px        / wght 400 / -0.01em   (grey line under the name)
       */
      fontSize: {
        display: [
          "clamp(1.75rem,4.1667vw,3.75rem)",
          { lineHeight: "1.1", letterSpacing: "-0.03em", fontWeight: "700" },
        ],
        title: [
          "clamp(1.5rem,3.3333vw,3rem)",
          { lineHeight: "1.1", letterSpacing: "-0.03em", fontWeight: "700" },
        ],
        subtitle: [
          "clamp(1.375rem,2.2222vw,2rem)",
          { lineHeight: "1.15", letterSpacing: "-0.03em", fontWeight: "700" },
        ],
        name: [
          "clamp(1.125rem,1.6667vw,1.5rem)",
          { lineHeight: "1.35", letterSpacing: "-0.01em", fontWeight: "400" },
        ],
        body: [
          "clamp(1rem,1.8056vw,1.625rem)",
          { lineHeight: "1.385", letterSpacing: "-0.01em", fontWeight: "400" },
        ],
        micro: [
          "clamp(0.9375rem,1.25vw,1.125rem)",
          { lineHeight: "1.333", letterSpacing: "-0.01em", fontWeight: "400" },
        ],
        // Small uppercase label: hero meta, section labels, step numbers.
        eyebrow: [
          "0.8125rem",
          { lineHeight: "1.5", letterSpacing: "0.08em", fontWeight: "400" },
        ],
        // Outcome figures — the largest type after the hero title. 56px @1440.
        stat: [
          "clamp(2rem,3.8889vw,3.5rem)",
          { lineHeight: "1.05", letterSpacing: "-0.03em", fontWeight: "700" },
        ],
        // One step under `body`. 21px at the 1440 reference.
        bodysm: [
          "clamp(0.9375rem,1.4583vw,1.3125rem)",
          { lineHeight: "1.45", letterSpacing: "-0.01em", fontWeight: "400" },
        ],
        // Reflection closer — the one-line thought that ends a section. 1.3x
        // bodysm, regular weight, body colour. Shared by every case page.
        reflection: [
          "clamp(1.21875rem,1.8958vw,1.70625rem)",
          { lineHeight: "1.35", letterSpacing: "-0.01em", fontWeight: "400" },
        ],
        // /work card title: 40px at the 1440 reference, the subtitle's own
        // leading and tracking, so it scales the way the subtitle does.
        cardtitle: [
          "clamp(1.75rem,2.7778vw,2.5rem)",
          { lineHeight: "1.15", letterSpacing: "-0.03em", fontWeight: "700" },
        ],
        // /work card tagline under the title: fixed 18px, open leading.
        cardtag: ["1.125rem", { lineHeight: "1.5", fontWeight: "400" }],
        // /work card meta line: role, timeline, platform at 13px, a touch of
        // tracking so the middots and dashes breathe.
        cardmeta: [
          "0.8125rem",
          { lineHeight: "1.5", letterSpacing: "0.01em", fontWeight: "400" },
        ],
        // Footer line under the name. Stays inside 14-15px at every width.
        tagline: [
          "clamp(0.875rem,1.0417vw,0.9375rem)",
          { lineHeight: "1.35", letterSpacing: "-0.01em", fontWeight: "400" },
        ],
      },
      borderRadius: {
        // Corner radius of every phone-screen image on the case pages. One value,
        // so no section drifts; tiles behind the screens keep their own radius.
        screen: "12px",
        card: "32px",
        hero: "40px",
      },
      maxWidth: {
        // The text measure on case pages: body copy, leads, closers and the
        // hero subtitle all cap here. One value, so the columns never drift.
        measure: "820px",
        // Measured off the reference at a 1440px viewport: section cards land at
        // 987px wide, the hero card slightly wider at 1027px. Both include the
        // 64px (px-8) gutter these shells carry.
        shell: "1051px",
        heroShell: "1091px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
