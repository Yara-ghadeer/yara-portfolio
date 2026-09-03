/**
 * Decorative illustration tucked into the bottom-right of its container,
 * overflowing the edge by about a tenth of its width. Hidden below md, where
 * there isn't room for it to read as anything but clutter.
 *
 * A plain img: it carries no meaning, so it is aria-hidden with an empty alt
 * and never goes through the image pipeline.
 */
export default function Decoration({
  src,
  width,
  opacity,
}: {
  src: string;
  width: number;
  opacity?: number;
}) {
  const overflow = Math.round(width * 0.1);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className="pointer-events-none absolute hidden select-none md:block"
      style={{ width, right: -overflow, bottom: -overflow, opacity }}
    />
  );
}
