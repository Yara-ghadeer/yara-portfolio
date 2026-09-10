import Link from "next/link";
import Avatar from "./Avatar";
import { nav, profile } from "@/content/site";

/** Opens in a new tab for real URLs and for the resume PDF, not for routes.
 *  The path is matched before any query string, so a cache-busting ?v= on the
 *  PDF does not quietly turn the new tab off. */
function opensNewTab(href: string, external?: boolean) {
  const path = href.split(/[?#]/)[0];
  return Boolean(external) && (/^https?:/.test(path) || path.endsWith(".pdf"));
}

/**
 * Minimal sticky nav. Quiet by design — 400 weight, muted until hovered.
 * All three links show at every width.
 */
export default function Nav() {
  return (
    <header className="sticky top-0 z-50 w-full bg-canvas/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-heroShell items-center justify-between px-5 py-4 sm:px-8">
        {/* Works from any page, unlike the same-page anchor this used to be. */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-sm text-[15px] font-normal tracking-[-0.01em] transition-colors duration-150 hover:text-ink/60 sm:text-base"
        >
          {/* Sized to sit with the nav text. It stays at every width: at 375px
              the name and avatar together are 130px against 335px of row, so
              there is no crowding to design around. */}
          <span className="inline-flex" aria-hidden="true">
            <Avatar size={26} float={false} />
          </span>
          {profile.name}
        </Link>

        <ul className="flex items-center gap-5 text-[15px] font-normal tracking-[-0.01em] sm:gap-7">
          {nav.map((item) => {
            const mobileHidden = item.label === "Work" ? "block" : "";
            const className =
              "rounded-sm text-ink/60 transition-colors duration-150 hover:text-ink";
            // The path decides, not the whole href: a static file keeps its
            // plain anchor even when a cache-busting ?v= is appended.
            const path = item.href.split(/[?#]/)[0];
            const isRoute = path.startsWith("/") && !path.endsWith(".pdf");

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
