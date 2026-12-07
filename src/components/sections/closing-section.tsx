import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function ClosingSection() {
  return (
    <section className="pb-8 sm:pb-12">
      <Container>
        <div className="rings overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-band text-lg font-medium tracking-[-0.04em] text-on-band">
            K
          </div>
          <p className="mt-8 text-xs tracking-[0.18em] text-accent-text uppercase">
            A proper website, within reach
          </p>
          <h2 className="mx-auto mt-4 max-w-xl font-display text-4xl leading-[1.02] font-normal tracking-[-0.045em] text-balance sm:text-6xl">
            Good ideas deserve{" "}
            <em className="font-serif font-normal text-accent-text italic">
              good websites.
            </em>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-muted">
            Starter websites from {siteConfig.startingPrice}. Tell us about the
            business, and we’ll reply with a next step.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="#contact">
              Start an enquiry
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
