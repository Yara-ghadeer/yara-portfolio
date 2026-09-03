import Image from "next/image";
import { profile } from "@/content/site";

/**
 * Circular avatar with a slow float, echoing the animated avatar on the
 * reference site. The float pauses for prefers-reduced-motion (see globals.css).
 *
 * `float` turns the drift off — a moving avatar in the sticky header would be
 * in the corner of the eye on every page, on every scroll.
 *
 * Renders `profile.avatarImage` when set, otherwise `profile.avatarEmoji`.
 */
export default function Avatar({
  size = 44,
  float = true,
}: {
  size?: number;
  float?: boolean;
}) {
  const shell = `inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] ${
    float ? "animate-float" : ""
  }`;

  if (profile.avatarImage) {
    return (
      <span style={{ width: size, height: size }} className={shell}>
        <Image
          src={profile.avatarImage}
          alt={profile.name}
          width={size * 3}
          height={size * 3}
          priority
          className="h-full w-full object-cover"
        />
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={profile.name}
      style={{ width: size, height: size, fontSize: size * 0.6 }}
      className={`${shell} leading-none`}
    >
      {profile.avatarEmoji}
    </span>
  );
}
