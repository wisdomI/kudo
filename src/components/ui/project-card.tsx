"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { useReveal } from "@/components/animations/scroll-reveal";
import { Illustration } from "@/components/ui/illustration";
import type { Project } from "@/types/content";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useReveal<HTMLElement>();
  const reverse = index % 2 === 1;

  return (
    <article ref={ref} className="reveal" style={{ animationDelay: "0.05s" }}>
      <Link
        href={`/work/${project.slug}`}
        className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div
          className={cn(
            "overflow-hidden rounded-lg lg:col-span-7",
            reverse && "lg:order-2",
          )}
        >
          <div className="flex min-h-64 items-center justify-center rounded-lg bg-[#F4F5F8] px-6 py-8 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
            <Illustration image={project.image} className="max-h-72" />
          </div>
        </div>
        <div className={cn("lg:col-span-5", reverse && "lg:order-1")}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md border border-border px-2 py-1 text-[11px] tracking-[0.14em] text-muted uppercase">
              Concept
            </span>
            <span className="text-sm text-muted">{project.industry}</span>
          </div>
          <h3 className="mt-4 font-display text-3xl tracking-[-0.045em] sm:text-4xl">
            {project.name}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {project.summary}
          </p>
          <p className="mt-4 text-sm text-foreground">
            {project.services.join(" · ")}
          </p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text">
            View the concept
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
