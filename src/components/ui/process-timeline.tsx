"use client";

import { useReveal } from "@/components/animations/scroll-reveal";
import { processSteps } from "@/data/process";
import type { ProcessStep } from "@/types/content";

export function ProcessTimeline() {
  return (
    <ol className="mt-14 grid gap-10 border-t border-on-band/20 pt-10 md:grid-cols-4 md:gap-8">
      {processSteps.map((step, index) => (
        <ProcessStepItem key={step.number} step={step} index={index} />
      ))}
    </ol>
  );
}

function ProcessStepItem({
  step,
  index,
}: {
  step: ProcessStep;
  index: number;
}) {
  const ref = useReveal<HTMLLIElement>();

  return (
    <li ref={ref} className="reveal" style={{ animationDelay: `${index * 0.08}s` }}>
      <p className="text-sm text-on-band/70">{step.number}</p>
      <h3 className="mt-3 font-display text-2xl tracking-[-0.04em]">{step.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-on-band/75">{step.body}</p>
    </li>
  );
}
