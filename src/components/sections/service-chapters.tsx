"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Illustration } from "@/components/ui/illustration";
import { serviceIllustrations } from "@/data/media";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServiceChapters() {
  const [active, setActive] = useState(0);
  const service = services[active];
  const illustration =
    serviceIllustrations[service.slug as keyof typeof serviceIllustrations];

  return (
    <div className="mt-14 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
      <div role="tablist" aria-label="Services" className="border-t border-border">
        {services.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              id={`service-tab-${item.slug}`}
              aria-selected={selected}
              aria-controls={`service-panel-${item.slug}`}
              className={cn(
                "flex w-full items-baseline gap-4 border-b py-5 text-left",
                selected ? "border-foreground" : "border-border text-muted",
              )}
              onClick={() => setActive(index)}
            >
              <span className="w-8 text-sm">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-display text-2xl tracking-[-0.04em] text-foreground">
                {item.title}
              </span>
              <ArrowRight
                className={cn(
                  "ml-auto size-4 shrink-0",
                  selected ? "text-foreground" : "text-muted",
                )}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`service-panel-${service.slug}`}
        aria-labelledby={`service-tab-${service.slug}`}
        className="rounded-[1.75rem] bg-wash px-6 py-8 sm:px-8"
      >
        <Illustration image={illustration} className="max-h-64" />
        <h3 className="mt-6 font-display text-3xl tracking-[-0.04em]">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {service.summary}
        </p>
        <div className="mt-6">
          <Button href={`/services#${service.slug}`} variant="secondary">
            Look at this service
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
