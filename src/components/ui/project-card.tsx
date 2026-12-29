"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { useReveal } from "@/components/animations/scroll-reveal";
import type { Project } from "@/types/content";
import { cn } from "@/lib/utils";

const plates = ["bg-wash", "bg-elevated", "bg-surface"] as const;

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useReveal<HTMLElement>();

  return (
    <article ref={ref} className="reveal h-full" style={{ animationDelay: "0.05s" }}>
      <Link
        href={`/work/${project.slug}`}
        className={cn(
          "group flex h-full flex-col rounded-[1.75rem] p-3",
          plates[index % plates.length],
        )}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            loading="lazy"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
          />
        </div>
        <div className="mt-auto rounded-2xl bg-background p-5">
          <p className="text-xs tracking-[0.14em] text-muted uppercase">
            Live · {project.industry}
          </p>
          <h3 className="mt-3 font-display text-2xl tracking-[-0.04em]">
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text">
            View the project
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
