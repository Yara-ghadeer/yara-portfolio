/**
 * One scroll listener for every revealed element on the page.
 *
 * Each registered node gets a `--reveal` custom property between 0 and 1, derived
 * from where its top edge sits in the viewport. globals.css turns that into
 * opacity and a small translate. Because the value is recomputed from scroll
 * offset every frame rather than latched on first intersection, the transition
 * reverses when scrolling back up.
 *
 * A single shared rAF loop keeps this to one layout read per element per frame,
 * instead of one observer and one listener per component.
 */

const nodes = new Set<HTMLElement>();

let frame = 0;
let listening = false;
let reducedMotion: MediaQueryList | null = null;

/** Fractions of viewport height where the transition starts and completes. */
const START = 0.95;
const END = 0.55;

function progressFor(el: HTMLElement) {
  const viewport = window.innerHeight || 1;
  const start = viewport * START;
  const span = viewport * (START - END) || 1;
  const travelled = (start - el.getBoundingClientRect().top) / span;
  return travelled < 0 ? 0 : travelled > 1 ? 1 : travelled;
}

function write(el: HTMLElement) {
  el.style.setProperty("--reveal", progressFor(el).toFixed(3));
}

function apply() {
  frame = 0;
  // All layout reads first, then all writes. Interleaving them would invalidate
  // layout between each measurement and thrash on every frame.
  const progress: number[] = [];
  nodes.forEach((el) => progress.push(progressFor(el)));
  let i = 0;
  nodes.forEach((el) => el.style.setProperty("--reveal", progress[i++].toFixed(3)));
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(apply);
}

function onReducedChange() {
  if (reducedMotion?.matches) {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    // Drop the property so the CSS default (fully revealed) takes over.
    nodes.forEach((el) => el.style.removeProperty("--reveal"));
  } else {
    schedule();
  }
}

/** Registers a node and returns its cleanup. */
export function register(el: HTMLElement) {
  if (!listening) {
    listening = true;
    reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotion.addEventListener("change", onReducedChange);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }

  if (reducedMotion?.matches) {
    return () => {
      nodes.delete(el);
    };
  }

  nodes.add(el);
  write(el); // seed this one node now so it never paints at the wrong value

  return () => {
    nodes.delete(el);
    el.style.removeProperty("--reveal");
  };
}
