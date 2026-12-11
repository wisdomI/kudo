import Link from "next/link";

import { Container } from "@/components/layout/container";
import { PricingBoard } from "@/components/ui/pricing-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site";

export function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <Container>
        <SectionHeading
          index="05 — Pricing"
          title="A starter price you can actually use."
          lede={`${siteConfig.startingPrice} is the fee for a defined business website. If the work is larger, we quote it. We don’t hide the gaps.`}
        />
        <div className="mt-12">
          <PricingBoard />
        </div>
        <p className="mt-8 text-sm text-muted">
          The same notes, with a little more room, live on the{" "}
          <Link href="/pricing" className="text-accent-text hover:underline">
            pricing page
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
