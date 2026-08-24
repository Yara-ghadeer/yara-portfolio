import Reveal from "../Reveal";
import ImageSlot from "./ImageSlot";
import type { CaseStudy } from "@/content/cases";

/** Project name, one-liner, ROLE / TIMELINE / PLATFORM, then the main mockup. */
export default function CaseHero({ study }: { study: CaseStudy }) {
  const meta = [
    { label: "Role", value: study.meta.role },
    { label: "Timeline", value: study.meta.timeline },
    { label: "Platform", value: study.meta.platform },
  ];

  return (
    <Reveal>
      <section className="rounded-card bg-white px-6 py-12 sm:px-12 sm:py-16">
        <h1 className="text-display">{study.name}</h1>
        <p className="mt-4 max-w-[720px] text-[clamp(1rem,1.3889vw,1.25rem)] leading-[1.5] tracking-[-0.01em] text-subtle">
          {study.tagline}
        </p>

        {/* Wraps to 2 + 1 on narrow screens, three across from sm up. */}
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:mt-12 sm:grid-cols-3">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="text-[13px] font-normal uppercase tracking-[0.08em] text-subtle">
                {item.label}
              </dt>
              <dd className="mt-2 text-[clamp(0.9375rem,1.1806vw,1.0625rem)] tracking-[-0.01em]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <ImageSlot
          image={study.hero}
          zoomable
          priority
          sizes="(max-width: 1051px) 100vw, 987px"
          className="mt-10 sm:mt-12"
        />
      </section>
    </Reveal>
  );
}
