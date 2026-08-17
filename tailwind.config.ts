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
        card: "#111111",
        oncard: "#F3F3F3",
        muted: "#9A9A9E",
        line: "#E3E3E5",
      },
      fontFamily: {
        sans: ["var(--font-kumbh)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      /**
       * The reference site's type scale, measured at a 1440px viewport. Each vw
       * term is tuned so the clamp lands on the exact reference value there, and
       * scales down sensibly below it.
       *
       *   display   60px / 72px / wght 800 / -1px
       *   title     48px / 48px / wght 600 / -2px
       *   subtitle  32px            (case study names — reference uses logos here)
       *   body      26px / 36px / wght 450 / -1px
       *   micro     18px / 24px / wght 500
       */
      fontSize: {
        display: [
          "clamp(1.75rem,4.1667vw,3.75rem)",
          { lineHeight: "1.2", letterSpacing: "-0.0167em", fontWeight: "800" },
        ],
        title: [
          "clamp(1.5rem,3.3333vw,3rem)",
          { lineHeight: "1", letterSpacing: "-0.0417em", fontWeight: "600" },
        ],
        subtitle: [
          "clamp(1.375rem,2.2222vw,2rem)",
          { lineHeight: "1.15", letterSpacing: "-0.03em", fontWeight: "600" },
        ],
        body: [
          "clamp(1rem,1.8056vw,1.625rem)",
          { lineHeight: "1.385", letterSpacing: "-0.0385em", fontWeight: "450" },
        ],
        micro: [
          "clamp(0.9375rem,1.25vw,1.125rem)",
          { lineHeight: "1.333", fontWeight: "500" },
        ],
      },
      borderRadius: {
        card: "32px",
        hero: "40px",
      },
      maxWidth: {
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
