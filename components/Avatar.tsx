import Image from "next/image";
import { profile } from "@/content/site";

/**
 * Circular avatar with a slow float, echoing the animated avatar on the
 * reference site. The float pauses for prefers-reduced-motion (see globals.css).
 *
 * Set `profile.avatar` to a file in /public to show a photo; leave it null and
 * this falls back to initials.
 */
export default function Avatar({ size = 44 }: { size?: number }) {
  const shell =
    "inline-flex shrink-0 animate-float items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)]";

  if (profile.avatar) {
    return (
      <span style={{ width: size, height: size }} className={shell}>
        <Image
          src={profile.avatar}
          alt={profile.name}
          width={size * 2}
          height={size * 2}
          priority
          className="h-full w-full object-cover"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={`${shell} text-[13px] font-semibold tracking-tight text-ink`}
    >
      {profile.initials}
    </span>
  );
}
