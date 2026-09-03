import StaggerReveal from "./StaggerReveal";
import type { ApproachStep } from "@/content/cases";

/** The grid form of the approach steps, revealed one cell at a time. */
export default function ApproachGrid({ steps }: { steps: ApproachStep[] }) {
  return (
    <StaggerReveal
      as="ol"
      className="grid items-start gap-10 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-8 lg:gap-x-16"
    >
      {steps.map((step, i) => (
        <li key={step.title} className="border-t border-black/[0.08] pt-5">
          <span className="text-eyebrow uppercase text-subtle">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 text-name font-bold">{step.title}</h3>
          <p className="mt-3 text-bodysm">{step.body}</p>
        </li>
      ))}
    </StaggerReveal>
  );
}
