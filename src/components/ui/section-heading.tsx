import { ScrollReveal } from "@/components/animations/scroll-reveal";

export function SectionHeading({
  index,
  title,
  lede,
}: {
  index: string;
  title: string;
  lede?: string;
}) {
  return (
    <ScrollReveal>
      <div className="max-w-2xl">
        <p className="flex items-center gap-2 text-sm text-accent-text">
          <span aria-hidden="true">✳</span>
          {index}
        </p>
        <h2 className="mt-4 font-display text-4xl leading-[1.02] font-normal tracking-[-0.045em] text-balance text-foreground sm:text-5xl">
          {title}
        </h2>
        {lede ? (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {lede}
          </p>
        ) : null}
      </div>
    </ScrollReveal>
  );
}
