import Reveal from "../Reveal";

type Props = {
  label: string;
  tone?: "white" | "dark";
  /** "eyebrow" renders the label small and uppercase instead of at body size. */
  labelStyle?: "default" | "eyebrow";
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
  children,
  className = "",
}: Props) {
  const surface =
    tone === "dark" ? "gradient-card text-white" : "bg-white text-ink";

  return (
    <Reveal>
      <section
        className={`rounded-card px-6 py-12 sm:px-12 sm:py-16 ${surface} ${className}`}
      >
        <p
          className={`${
            labelStyle === "eyebrow" ? "text-eyebrow uppercase" : "text-micro"
          } ${tone === "dark" ? "text-muted" : "text-subtle"}`}
        >
          {label}
        </p>
        <div className="mt-6 sm:mt-8">{children}</div>
      </section>
    </Reveal>
  );
}
