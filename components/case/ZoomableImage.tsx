"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { CaseImage } from "@/content/cases";

type Props = {
  image: CaseImage & { src: string };
  priority?: boolean;
  className?: string;
  sizes?: string;
};

/**
 * Case study image that opens full screen when clicked.
 *
 * Flow boards carry small UI detail that no in-page size can show, so the
 * overlay loads the original file rather than an optimised thumbnail. It is a
 * button, so it works from the keyboard; Escape and any click close it.
 */
export default function ZoomableImage({
  image,
  priority = false,
  className = "",
  sizes,
}: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden"; // don't scroll the page behind

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${image.alt} — open full size`}
        className={`group block w-full cursor-zoom-in ${
          image.framed ? "" : "overflow-hidden rounded-[24px]"
        } ${className}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="h-auto w-full transition-transform duration-300 ease-out group-hover:scale-[1.01]"
        />
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-ink/95 p-4 sm:p-10"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-[22px] leading-none text-white transition-colors hover:bg-white/20 sm:right-8 sm:top-8"
          >
            ×
          </button>
          {/* The original file, not an optimised copy — the point is the detail. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            onClick={(event) => event.stopPropagation()}
            className={`max-h-full max-w-full cursor-default object-contain ${
              image.framed ? "" : "rounded-[12px]"
            }`}
          />
        </div>
      ) : null}
    </>
  );
}
