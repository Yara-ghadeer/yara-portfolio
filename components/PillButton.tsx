import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
  /** White pill, black text — for the black footer band. */
  inverted?: boolean;
};

/** Black pill, white text — the only button style on the site (inverted on black). */
export default function PillButton({
  href,
  children,
  external,
  className = "",
  inverted = false,
}: Props) {
  // 62px tall with 26px side padding and 20px/500 text — measured off the reference.
  const classes =
    "inline-flex h-[52px] items-center justify-center rounded-full px-6 text-[17px] font-medium sm:h-[62px] sm:px-[26px] sm:text-[20px] sm:tracking-[-0.015em] " +
    (inverted ? "bg-white text-ink " : "bg-ink text-white ") +
    "transition-transform duration-150 ease-out hover:scale-[1.03] active:scale-[0.98] " +
    className;

  // Placeholder hrefs are still "#", so only real URLs get a new tab.
  const opensNewTab = external && href.startsWith("http");

  if (external || href.startsWith("mailto:") || href === "#") {
    return (
      <a
        href={href}
        className={classes}
        {...(opensNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
