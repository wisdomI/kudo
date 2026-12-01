import { Container } from "@/components/layout/container";
import { ProcessTimeline } from "@/components/ui/process-timeline";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <Container>
        <SectionHeading
          index="03 — How it works"
          title="Four steps. No mystery."
          lede="You should always know what happens next, and what we are waiting on from you."
        />
        <ProcessTimeline />
      </Container>
    </section>
  );
}
