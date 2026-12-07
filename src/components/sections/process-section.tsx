import { Container } from "@/components/layout/container";
import { ProcessTimeline } from "@/components/ui/process-timeline";

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-24 bg-band py-20 text-on-band sm:py-28">
      <Container>
        <p className="flex items-center gap-2 text-sm text-on-band/80">
          <span aria-hidden="true">✳</span>
          How a project moves
        </p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <h2 className="max-w-xl font-display text-4xl leading-[1.02] font-normal tracking-[-0.045em] text-balance sm:text-6xl">
            Four steps.{" "}
            <em className="font-serif font-normal italic">No mystery.</em>
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-on-band/75 lg:justify-self-end">
            You should always know what happens next, and what we are waiting on
            from you.
          </p>
        </div>
        <ProcessTimeline />
      </Container>
    </section>
  );
}
