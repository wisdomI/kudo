import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <Container>
        {testimonials.length === 0 ? (
          <SectionHeading
            index="07 — Notes from clients"
            title="We’ll publish kind words when a client wants them shared."
            lede="KUDO won’t invent reviews. If you work with us and you’re happy to be quoted, this is where that note will live."
          />
        ) : (
          <>
            <SectionHeading
              index="07 — Notes from clients"
              title="In their words."
              lede="Published only with permission."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <TestimonialCard
                  key={`${testimonial.name}-${testimonial.business}`}
                  testimonial={testimonial}
                />
              ))}
            </div>
          </>
        )}
      </Container>
    </section>
  );
}
