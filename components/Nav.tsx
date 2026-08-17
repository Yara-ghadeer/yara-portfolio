import { nav, profile } from "@/content/site";

/**
 * Minimal sticky nav. Quiet by design — 400 weight, muted until hovered.
 * On mobile the two anchor links drop away and only Contact remains, which is
 * the one that matters on a phone.
 */
export default function Nav() {
  return (
    <header className="sticky top-0 z-50 w-full bg-canvas/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-heroShell items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="rounded-sm text-[15px] font-normal tracking-[-0.01em] transition-colors duration-150 hover:text-ink/60 sm:text-base"
        >
          {profile.name}
        </a>

        <ul className="flex items-center gap-5 text-[15px] font-normal tracking-[-0.01em] sm:gap-7">
          {nav.map((item) => {
            // Only Contact survives on mobile; the anchors are desktop-only.
            const mobileHidden = item.label !== "Contact" ? "hidden sm:block" : "";
            return (
              <li key={item.label} className={mobileHidden}>
                <a
                  href={item.href}
                  {...(item.external && item.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="rounded-sm text-ink/60 transition-colors duration-150 hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
