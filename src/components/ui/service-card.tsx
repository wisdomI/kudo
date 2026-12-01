"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { useReveal } from "@/components/animations/scroll-reveal";
import type { Service } from "@/types/content";

export function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const ref = useReveal<HTMLLIElement>();
  const number = String(index + 1).padStart(2, "0");

  return (
    <li
      ref={ref}
      className="reveal"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <Link
        href={`/services#${service.slug}`}
        className="group grid gap-3 border-b border-border py-7 md:grid-cols-12 md:items-baseline md:gap-6"
      >
        <span className="text-sm text-muted md:col-span-1">{number}</span>
        <span className="font-display text-2xl tracking-[-0.04em] text-foreground transition-colors group-hover:text-accent-text md:col-span-4">
          {service.title}
        </span>
        <span className="text-sm leading-relaxed text-muted md:col-span-6 sm:text-base">
          {service.summary}
        </span>
        <ArrowUpRight
          className="size-5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:col-span-1 md:justify-self-end"
          aria-hidden="true"
        />
      </Link>
    </li>
  );
}
