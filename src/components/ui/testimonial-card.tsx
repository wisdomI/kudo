import type { Testimonial } from "@/types/content";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="rounded-lg border border-border bg-surface p-6 sm:p-8">
      <blockquote className="text-lg leading-relaxed text-foreground">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-6 text-sm">
        <span className="font-medium text-foreground">{testimonial.name}</span>
        <span className="text-muted"> · {testimonial.business}</span>
      </figcaption>
    </figure>
  );
}
