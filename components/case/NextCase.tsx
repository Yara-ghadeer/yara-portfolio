import PillButton from "../PillButton";
import Reveal from "../Reveal";
import type { CaseStudy } from "@/content/cases";

/** Compact card at the foot of every case study, looping through the set. */
export default function NextCase({ study }: { study: CaseStudy }) {
  return (
    <Reveal>
      <section className="rounded-card bg-white px-6 py-10 sm:px-12 sm:py-12">
        <p className="text-micro text-subtle">Next case</p>
        <div className="mt-5 flex flex-col gap-6 sm:mt-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-display">{study.name}</h2>
          <PillButton href={`/${study.slug}`}>Read case</PillButton>
        </div>
      </section>
    </Reveal>
  );
}
