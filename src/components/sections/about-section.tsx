import { Container } from "@/components/layout/container";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Illustration } from "@/components/ui/illustration";
import { aboutIllustration } from "@/data/media";
import { siteConfig } from "@/lib/site";

const points = [
  {
    title: "Why KUDO exists",
    body: "A lot of good businesses are still making do with a page that doesn’t work on a phone, or with no website at all. A proper site should be something you can commission without learning a new trade.",
  },
  {
    title: "How we work",
    body: "We start from the business, not a template. The pages, the words, and the way someone gets in touch are decided before the decoration. You don’t need technical knowledge to take part.",
  },
  {
    title: "What we won’t do",
    body: "We won’t invent reviews, promise a place on Google, or call a vague idea an unlimited build. The scope is something you can read.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <Container>
        <ScrollReveal>
          <p className="flex items-center gap-2 text-sm text-accent-text">
            <span aria-hidden="true">✳</span>
            About the studio
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] font-normal tracking-[-0.045em] sm:text-5xl">
            We like good ideas. We love seeing them{" "}
            <em className="font-serif font-normal text-accent-text italic">online.</em>
          </h2>
        </ScrollReveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <figure>
            <div className="rounded-[1.75rem] bg-wash px-6 py-8">
              <Illustration image={aboutIllustration} className="max-h-80" />
            </div>
            <figcaption className="mt-3 text-xs leading-relaxed text-muted">
              An illustration of people working together. Not the KUDO team.
            </figcaption>
            <p className="mt-6 font-display text-3xl leading-tight tracking-[-0.04em] text-accent-text">
              {siteConfig.proposition}
            </p>
          </figure>
          <div className="space-y-8">
            {points.map((point) => (
              <div key={point.title}>
                <h3 className="font-display text-xl tracking-[-0.03em]">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {point.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
