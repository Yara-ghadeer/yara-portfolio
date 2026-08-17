import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
};

/** Black pill, white text — the only button style on the site. */
export default function PillButton({ href, children, external, className = "" }: Props) {
  const classes =
    "inline-flex items-center justify-center rounded-full bg-ink px-7 py-3.5 text-[15px] font-medium text-white " +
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
