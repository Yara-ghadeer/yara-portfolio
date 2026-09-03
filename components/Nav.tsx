import Link from "next/link";
import { nav, profile } from "@/content/site";

/** Opens in a new tab for real URLs and for the resume PDF, not for routes. */
function opensNewTab(href: string, external?: boolean) {
  return Boolean(external) && (/^https?:/.test(href) || href.endsWith(".pdf"));
}

/**
 * Minimal sticky nav. Quiet by design — 400 weight, muted until hovered.
 * On mobile the two anchor links drop away and only Contact remains, which is
 * the one that matters on a phone.
 */
export default function Nav() {
  return (
    <header className="sticky top-0 z-50 w-full bg-canvas/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-heroShell items-center justify-between px-5 py-4 sm:px-8">
        {/* Works from any page, unlike the same-page anchor this used to be. */}
        <Link
          href="/"
          className="rounded-sm text-[15px] font-normal tracking-[-0.01em] transition-colors duration-150 hover:text-ink/60 sm:text-base"
        >
          {profile.name}
        </Link>

        <ul className="flex items-center gap-5 text-[15px] font-normal tracking-[-0.01em] sm:gap-7">
          {nav.map((item) => {
            // Only Contact survives on mobile; the rest are desktop-only.
            const mobileHidden = item.label !== "Contact" ? "hidden sm:block" : "";
            const className =
              "rounded-sm text-ink/60 transition-colors duration-150 hover:text-ink";
            const isRoute = item.href.startsWith("/") && !item.href.endsWith(".pdf");

            return (
              <li key={item.label} className={mobileHidden}>
                {isRoute ? (
                  <Link href={item.href} className={className}>
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    {...(opensNewTab(item.href, item.external)
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    {...("ariaLabel" in item && item.ariaLabel
                      ? { "aria-label": item.ariaLabel }
                      : {})}
                    className={className}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
