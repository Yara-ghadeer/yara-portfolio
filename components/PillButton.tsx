import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
};

/** Black pill, white text — the only button style on the site. */
export default function PillButton({ href, children, external, className = "" }: Props) {
  // 62px tall with 26px side padding and 20px/500 text — measured off the reference.
  const classes =
    "inline-flex h-[52px] items-center justify-center rounded-full bg-ink px-6 text-[17px] font-medium text-white sm:h-[62px] sm:px-[26px] sm:text-[20px] sm:tracking-[-0.015em] " +
    "transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] " +
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink " +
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
