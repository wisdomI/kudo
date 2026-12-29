"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { projects } from "@/data/projects";

export function ConceptSpreads() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const cards = [...root.querySelectorAll<HTMLElement>("[data-spread]")];
      const active = !reduce.matches;

      cards.forEach((card, index) => {
        if (!active) {
          card.style.removeProperty("--spread-scale");
          return;
        }

        const nextTop =
          cards[index + 1]?.getBoundingClientRect().top ?? window.innerHeight + 500;
        const progress = Math.max(
          0,
          Math.min(1, (window.innerHeight - nextTop) / window.innerHeight),
        );
        card.style.setProperty("--spread-scale", String(1 - 0.025 * progress));
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    reduce.addEventListener("change", update);

    return () => {
      window.removeEventListener("scroll", onScroll);
      reduce.removeEventListener("change", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="concept-spreads mx-auto w-full max-w-[1180px] px-5 sm:px-8">
      {projects.map((project, index) => (
        <article key={project.slug} data-spread className="concept-spread">
          <div className="flex items-end justify-between gap-6 pb-5">
            <div className="flex items-baseline gap-4">
              <span className="text-xs whitespace-nowrap text-muted">
                {String(index + 1).padStart(2, "0")} /
              </span>
              <h3 className="font-display text-4xl tracking-[-0.05em] sm:text-5xl">
                {project.name}
              </h3>
            </div>
            <p className="max-w-[8rem] text-right text-[11px] leading-relaxed text-muted">
              Live site
              <br />
              {project.industry}
            </p>
          </div>

          <div className="grid items-stretch gap-5 lg:grid-cols-[1.45fr_0.85fr]">
            <Link
              href={`/work/${project.slug}`}
              aria-label={`View the ${project.name} project`}
              className="relative block min-h-64 overflow-hidden sm:min-h-80"
            >
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 680px, 100vw"
                className="object-cover object-top"
              />
            </Link>
            <div
              className="flex flex-col justify-between gap-8 p-6 sm:p-8"
              style={{ background: project.palette.card, color: project.palette.fg }}
            >
              <div>
                <p className="font-display text-2xl leading-tight tracking-[-0.04em] sm:text-3xl">
                  {project.preview.headline}
                </p>
                <p className="mt-4 text-sm leading-relaxed" style={{ color: project.palette.muted }}>
                  {project.summary}
                </p>
              </div>
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium"
                style={{ color: project.palette.accent }}
              >
                View the project
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
