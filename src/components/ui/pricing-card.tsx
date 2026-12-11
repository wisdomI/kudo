import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { commercialTerms, exclusions, plans } from "@/data/pricing";
import { enquiryHref } from "@/lib/site";
import type { Plan } from "@/types/content";
import { cn } from "@/lib/utils";

export function PricingCard({
  plan,
  className,
}: {
  plan: Plan;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "lift flex h-full flex-col rounded-[1.75rem] p-6 sm:p-8",
        plan.featured
          ? "bg-band text-on-band"
          : "border border-border bg-surface",
        className,
      )}
    >
      <p
        className={cn(
          "text-sm",
          plan.featured ? "text-on-band/75" : "text-muted",
        )}
      >
        {plan.name}
      </p>
      <p
        className={cn(
          "mt-5 font-display tracking-[-0.05em] text-balance",
          plan.price.includes(" or ")
            ? "text-3xl leading-[1.05] sm:text-4xl"
            : plan.featured
              ? "text-5xl sm:text-6xl"
              : "text-3xl",
        )}
      >
        {plan.price}
      </p>
      <p className={cn("mt-2 text-sm", plan.featured ? "text-on-band/75" : "text-muted")}>
        {plan.priceNote}
      </p>
      <p
        className={cn(
          "mt-5 text-sm leading-relaxed",
          plan.featured ? "text-on-band/80" : "text-muted",
        )}
      >
        {plan.description}
      </p>
      <ul className="mt-6 space-y-3">
        {plan.items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-snug">
            <Check
              className={cn(
                "mt-0.5 size-4 shrink-0",
                plan.featured ? "text-on-band" : "text-accent-text",
              )}
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Button
          href={enquiryHref({ type: plan.enquiryType, budget: plan.budget })}
          variant={plan.featured ? "inverse" : "secondary"}
        >
          {plan.cta}
        </Button>
      </div>
    </article>
  );
}

export function PricingBoard() {
  const [starter, ...rest] = plans;

  if (!starter) return null;

  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-3">
        <PricingCard plan={starter} />
        {rest.map((plan) => (
          <PricingCard key={plan.id} plan={plan} />
        ))}
      </div>

      <div className="mt-12 grid gap-10 border-t border-border pt-10 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-2xl tracking-[-0.04em]">
            Not included in the starter fee
          </h3>
          <ul className="mt-5 space-y-2">
            {exclusions.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-muted">
                — {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          {commercialTerms.map((term) => (
            <div key={term.title}>
              <h3 className="font-display text-xl tracking-[-0.03em]">{term.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{term.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
