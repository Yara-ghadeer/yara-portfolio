"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { CaseImage } from "@/content/cases";

type Props = {
  image: CaseImage & { src: string };
  priority?: boolean;
  className?: string;
  sizes?: string;
  quality?: number;
  /** Backdrop tint for the overlay. Defaults to the near-opaque ink wash. */
  overlayClassName?: string;
  /** Serve the file untouched, with no resize or re-encode. */
  unoptimized?: boolean;
  /**
   * Wraps the image inside the trigger. Lets a caller make the whole
   * surrounding card the clickable surface rather than just the picture.
   */
  imageWrapperClassName?: string;
  /** Rendered inside the trigger, below the image — a caption or hint. */
  after?: React.ReactNode;
  /**
   * Overlay mode. `contain` (default) fits the whole image inside the
   * viewport. `scroll` shows it at full width and lets the overlay scroll
   * vertically — for full-page captures far taller than any screen.
   */
  overlayFit?: "contain" | "scroll";
  /** Nudge the image up by 1% on hover. Off for cards that must sit still. */
  hoverScale?: boolean;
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
  quality,
  overlayClassName = "bg-ink/95",
  unoptimized = false,
  imageWrapperClassName,
  after,
  overlayFit = "contain",
  hoverScale = true,
}: Props) {
  const imgClass = hoverScale
    ? "h-auto w-full transition-transform duration-300 ease-out group-hover:scale-[1.01]"
    : "h-auto w-full";
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  /** Closing always hands focus back to the image that opened the overlay. */
  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    // Focus starts inside the overlay, so the next Tab stays in it.
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab") return;

      // Only two stops in here — the close button and the image wrapper — so
      // the trap is a straight wrap-around rather than a tabbable-node walk.
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden"; // don't scroll the page behind

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${image.alt} — open full size`}
        // In card mode the caller owns the box — display, radius and clipping
        // all come from its own className, so the defaults would only fight it.
        className={
          imageWrapperClassName
            ? `group cursor-pointer ${className}`
            : `group block w-full cursor-pointer ${
                image.framed ? "" : "overflow-hidden rounded-screen"
              } ${className}`
        }
      >
        {/* The wrapper is optional: without one the image is the whole trigger,
            which is what every case outside the solution rows wants. */}
        {imageWrapperClassName ? (
          <span className={imageWrapperClassName}>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes={sizes}
              quality={quality}
              priority={priority}
              loading={priority ? undefined : "lazy"}
              unoptimized={unoptimized || image.src.endsWith(".svg")}
              className={imgClass}
            />
          </span>
        ) : (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={sizes}
            quality={quality}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            unoptimized={unoptimized || image.src.endsWith(".svg")}
            className={imgClass}
          />
        )}
        {after}
      </button>

      {/* Portalled to <body>: ancestors animate with transforms, which would
          otherwise become the containing block and trap this fixed overlay. */}
      {open
        ? createPortal(
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={image.alt}
              onClick={close}
              className={`fixed inset-0 z-[100] flex cursor-zoom-out justify-center p-4 pt-[calc(4.75rem+env(safe-area-inset-top))] sm:p-10 ${
                overlayFit === "scroll"
                  ? "items-start overflow-y-auto overscroll-contain"
                  : "items-center"
              } ${overlayClassName}`}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close"
                // Fixed to the viewport corner at 24px, the same at every size, so
                // the aspect ratio of the image below never moves it.
                className="fixed right-[max(1.5rem,env(safe-area-inset-right))] top-[max(1.5rem,env(safe-area-inset-top))] z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-[0_2px_10px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#E9E4EA] focus-visible:rounded-full focus-visible:outline-white"
              >
                {/*
              Drawn rather than typed. A "×" character is centred by its font's
              metrics, not by its ink: in Kumbh Sans it lands 2.65px below the
              middle of a 44px button, which no amount of flex centring fixes
              because flex centres the line box, not the glyph. These two
              strokes are symmetric about the viewBox centre, so the icon is
              centred by construction.
            */}
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </svg>
              </button>
              {/*
            The image sits on its own padded board rather than straight on the
            overlay. Most case exports are transparent PNGs, so without a fill
            the dark wash showed through the artwork. The board carries the
            size limit, so it is the padded box that fits the viewport, not the
            bare image — hence the calc: 90vh/90vw less the 24px inset either
            side. Clicks on the board are inert; the overlay around it closes.
          */}
              <div
                onClick={(event) => event.stopPropagation()}
                className={`cursor-default rounded-[12px] bg-[#F4F4F6] p-6 ${
                  overlayFit === "scroll"
                    ? "w-full max-w-[1440px]"
                    : "flex max-h-[90vh] max-w-[90vw] items-center justify-center"
                }`}
              >
                {/* The original file, not an optimised copy — the point is the detail. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  alt={image.alt}
                  className={`${
                    overlayFit === "scroll"
                      ? "h-auto w-full"
                      : "max-h-[calc(90vh-3rem)] max-w-[calc(90vw-3rem)] object-contain"
                  } ${image.framed ? "" : "rounded-[12px]"}`}
                />
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
