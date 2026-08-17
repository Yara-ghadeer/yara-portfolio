import { profile } from "@/content/site";

/**
 * Placeholder avatar — initials in a white circle.
 * Swap for a photo later: drop the file in /public and render an <Image /> here.
 */
export default function Avatar({ size = 44 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-white text-[13px] font-semibold tracking-tight text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
    >
      {profile.initials}
    </span>
  );
}
