import Avatar from "./Avatar";
import PillButton from "./PillButton";
import Reveal from "./Reveal";
import { footer, profile } from "@/content/site";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-shell px-5 pb-14 sm:px-8 sm:pb-20">
      <Reveal className="border-t border-line pt-10 sm:pt-12">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <Avatar size={48} />
            {/* Name and tagline sit in their own column, so the gap between them
                is just the leading rather than the avatar's extra height. */}
            <div>
              <p className="text-name">{profile.name}</p>
              <p className="text-tagline text-subtle">{profile.title}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            {footer.actions.map((action) => (
              <PillButton
                key={action.label}
                href={action.href}
                external={"external" in action ? Boolean(action.external) : false}
              >
                {action.label}
              </PillButton>
            ))}
          </div>
        </div>

        <p className="mt-10 text-[14px] text-muted sm:mt-12">{footer.copyright}</p>
      </Reveal>
    </footer>
  );
}
