import { Suspense } from "react";

import { Container } from "@/components/layout/container";
import { ContactForm } from "@/components/forms/contact-form";
import { SectionHeading } from "@/components/ui/section-heading";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
        <SectionHeading
          index="09 — Contact"
          title="Tell us about the business."
          lede="A name, what you do, and the kind of website you have in mind. We’ll reply with a next step, not a brochure."
        />
        <Suspense
          fallback={
            <div className="min-h-[28rem] rounded-lg border border-border bg-surface" />
          }
        >
          <ContactForm />
        </Suspense>
      </Container>
    </section>
  );
}
