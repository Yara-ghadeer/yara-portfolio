import Avatar from "./Avatar";
import PillButton from "./PillButton";
import { footer, profile } from "@/content/site";

/**
 * Black band across the full viewport; the content sits in the shell inside
 * it. No reveal wrapper — the footer is painted black and fully visible on
 * first paint, before any scrolling. The top margin keeps it off the last
 * section (the purple Outcome band on the case pages).
 */
export default function Footer() {
  return (
    <footer className="mt-16 w-full bg-ink text-white sm:mt-24">
      <div className="mx-auto max-w-shell px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <Avatar size={48} />
            {/* Name and tagline sit in their own column, so the gap between them
                is just the leading rather than the avatar's extra height. */}
            <div>
              <p className="text-name text-white">{profile.name}</p>
              <p className="text-tagline text-white/70">{profile.title}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            {footer.actions.map((action) => (
              <PillButton
                key={action.label}
                href={action.href}
                external={"external" in action ? Boolean(action.external) : false}
                inverted
              >
                {action.label}
              </PillButton>
            ))}
          </div>
        </div>

        <p className="mt-10 text-[14px] text-white/60 sm:mt-12">{footer.copyright}</p>
      </div>
    </footer>
  );
}
