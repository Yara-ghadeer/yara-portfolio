import { nav, profile } from "@/content/site";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 w-full bg-canvas/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-shell items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
        <a
          href="#top"
          className="text-[15px] font-semibold tracking-tight sm:text-base"
        >
          {profile.name}
        </a>

        <ul className="flex items-center gap-5 text-[14px] text-ink/70 sm:gap-7 sm:text-[15px]">
          {nav.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                {...(item.external && item.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="transition-colors duration-200 hover:text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
