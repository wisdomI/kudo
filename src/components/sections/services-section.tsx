import { Container } from "@/components/layout/container";
import { ServiceChapters } from "@/components/sections/service-chapters";

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-sm text-accent-text">
              <span aria-hidden="true">✳</span>
              A website with a job to do
            </p>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-[1.02] font-normal tracking-[-0.045em] text-balance sm:text-6xl">
              Less noise.{" "}
              <em className="font-serif font-normal text-accent-text italic">
                More clarity.
              </em>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted lg:justify-self-end lg:pb-2">
            Six ways we help a business show up properly. The words are about the
            outcome, not the toolchain.
          </p>
        </div>
        <ServiceChapters />
      </Container>
    </section>
  );
}
