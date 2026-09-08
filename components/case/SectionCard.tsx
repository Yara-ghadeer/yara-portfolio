import Reveal from "../Reveal";

/**
 * Section card padding, shared by every case page. One value for all cards,
 * white and dark alike, so text starts on the same left edge in every section.
 * 24px sides / 48px vertical below sm; 48px sides / 64px vertical from sm.
 */
export const SECTION_PAD_X = "px-6 sm:px-12";
export const SECTION_PAD_Y = "py-12 sm:py-16";
export const SECTION_PAD = `${SECTION_PAD_X} ${SECTION_PAD_Y}`;

type Props = {
  label: string;
  tone?: "white" | "dark";
  /** "eyebrow" renders the label small and uppercase instead of at body size. */
  labelStyle?: "default" | "eyebrow";
  /** Solid fill for a dark band in a case's own colour (replaces the gradient). */
  background?: string;
  /** Label colour on a dark band: the muted grey (default) or white. */
  labelTone?: "muted" | "white";
  children: React.ReactNode;
  className?: string;
};

/**
 * One case-study section: a rounded card with a small grey label above its
 * content. Wrapped in Reveal so it picks up the same scroll-linked grey-to-black
 * transition as the homepage.
 */
export default function SectionCard({
  label,
  tone = "white",
  labelStyle = "default",
  background,
  labelTone = "muted",
  children,
  className = "",
}: Props) {
  const surface =
    tone === "dark"
      ? background
        ? "text-white"
        : "gradient-card text-white"
      : "bg-white text-ink";
  const labelColor =
    tone === "dark"
      ? labelTone === "white"
        ? "text-white"
        : "text-muted"
      : "text-subtle";

  return (
    <Reveal>
      <section
        className={`rounded-card ${SECTION_PAD} ${surface} ${className}`}
        style={background ? { backgroundColor: background } : undefined}
      >
        <p
          className={`${
            labelStyle === "eyebrow" ? "text-eyebrow uppercase" : "text-micro"
          } ${labelColor}`}
        >
          {label}
        </p>
        <div className="mt-6 sm:mt-8">{children}</div>
      </section>
    </Reveal>
  );
}
