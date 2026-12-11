import Link from "next/link";

import { Container } from "@/components/layout/container";
import { ConceptSpreads } from "@/components/sections/concept-spreads";
import { SectionHeading } from "@/components/ui/section-heading";

export function WorkSection() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-border pt-16 pb-4 sm:pt-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="Selected work"
            title="Websites already out in the world."
            lede="These are live sites. The picture on each card is the homepage as it loads today."
          />
          <Link
            href="/work"
            className="shrink-0 text-sm font-medium text-accent-text hover:underline"
          >
            All work
          </Link>
        </div>
      </Container>
      <div className="mt-12">
        <ConceptSpreads />
      </div>
    </section>
  );
}
