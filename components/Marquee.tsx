type Card = { title: string; body: string };

/**
 * "Beyond Design" band, built the same way as the Banzeeni hero marquee: the
 * set of cards is rendered twice and the track translates from 0 to -50% on a
 * linear 40s loop (see `.marquee-track.marquee-cards` in globals.css), so the
 * second copy lands exactly where the first started. Pauses on hover and on
 * focus within. Under prefers-reduced-motion the animation is off, the
 * duplicate set is hidden, and the row is a plain horizontal scroller. The
 * container fades 48px at each edge so cards dissolve rather than cut off.
 */
export default function Marquee({ cards }: { cards: Card[] }) {
  // The inter-copy gap lives inside each copy as trailing padding, so the
  // track is exactly two copies wide and -50% is seamless.
  const set = (duplicate: boolean) => (
    <div
      className="flex shrink-0 gap-5 pr-5 sm:gap-6 sm:pr-6"
      aria-hidden={duplicate || undefined}
      data-duplicate={duplicate || undefined}
    >
      {cards.map((card) => (
        <article
          key={`${duplicate ? "copy" : "orig"}-${card.title}`}
          className="gradient-card flex w-[80vw] shrink-0 flex-col rounded-[40px] px-8 py-12 text-white sm:w-[380px] sm:px-12 sm:py-14 lg:py-16"
        >
          <p className="text-micro text-muted">{card.title}</p>
          <p className="mt-7 text-micro sm:mt-9">{card.body}</p>
        </article>
      ))}
    </div>
  );

  return (
    <div className="marquee marquee-fade marquee-viewport no-scrollbar overflow-x-auto">
      <div className="marquee-track marquee-cards flex w-max">
        {set(false)}
        {set(true)}
      </div>
    </div>
  );
}
