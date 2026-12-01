"use client";

import { useReveal } from "@/components/animations/scroll-reveal";
import { processSteps } from "@/data/process";
import type { ProcessStep } from "@/types/content";

export function ProcessTimeline() {
  return (
    <div className="relative mt-14">
      <div
        className="absolute top-0 bottom-0 left-5 w-px bg-border md:top-5 md:bottom-auto md:left-0 md:h-px md:w-full"
        aria-hidden="true"
      />
      <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
        {processSteps.map((step, index) => (
          <ProcessStepItem key={step.number} step={step} index={index} />
        ))}
      </ol>
    </div>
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
    <li
      ref={ref}
      className="reveal grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 md:grid-cols-1 md:gap-0"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <span className="relative z-10 inline-flex size-10 items-center justify-center rounded-md border border-border bg-background font-display text-sm">
        {step.number}
      </span>
      <div>
        <h3 className="font-display text-2xl tracking-[-0.04em] md:mt-5">
          {step.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
      </div>
    </li>
  );
}
