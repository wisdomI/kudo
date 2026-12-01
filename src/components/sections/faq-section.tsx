import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/seo/json-ld";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqGraph } from "@/lib/schema";

export function FAQSection() {
  return (
    <section id="faqs" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <JsonLd data={faqGraph()} />
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          index="08 — Questions"
          title="Before you write to us."
          lede="Short answers. The pricing page has the longer version of what is included."
        />
        <FAQAccordion />
      </Container>
    </section>
  );
}
