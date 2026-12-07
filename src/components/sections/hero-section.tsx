import { ArrowDown, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Illustration } from "@/components/ui/illustration";
import { heroIllustration } from "@/data/media";
import { siteConfig } from "@/lib/site";

const wavePaths = [
  "M0,118.6C60,129.2,120,134.7,180,130.3C240,125.8,300,112,360,101.4C420,90.8,480,85.3,540,89.7C600,94.2,660,108,720,118.6C780,129.2,840,134.7,900,130.3C960,125.8,1020,112,1080,101.4C1140,90.8,1200,85.3,1260,89.7C1320,94.2,1380,108,1440,118.6C1500,129.2,1560,134.7,1620,130.3C1680,125.8,1740,112,1800,101.4C1860,90.8,1920,85.3,1980,89.7C2040,94.2,2100,108,2160,118.6C2220,129.2,2280,134.7,2340,130.3C2400,125.8,2460,112,2520,101.4C2580,90.8,2640,85.3,2700,89.7C2760,94.2,2820,108,2880,118.6",
  "M0,229.6C60,232.2,120,220.6,180,205.1C240,189.6,300,173.1,360,170.4C420,167.8,480,179.4,540,194.9C600,210.4,660,226.9,720,229.6C780,232.2,840,220.6,900,205.1C960,189.6,1020,173.1,1080,170.4C1140,167.8,1200,179.4,1260,194.9C1320,210.4,1380,226.9,1440,229.6C1500,232.2,1560,220.6,1620,205.1C1680,189.6,1740,173.1,1800,170.4C1860,167.8,1920,179.4,1980,194.9C2040,210.4,2100,226.9,2160,229.6C2220,232.2,2280,220.6,2340,205.1C2400,189.6,2460,173.1,2520,170.4C2580,167.8,2640,179.4,2700,194.9C2760,210.4,2820,226.9,2880,229.6",
  "M0,302.2C60,295.2,120,283.1,180,276.7C240,270.4,300,270.9,360,277.8C420,284.8,480,296.9,540,303.3C600,309.6,660,309.1,720,302.2C780,295.2,840,283.1,900,276.7C960,270.4,1020,270.9,1080,277.8C1140,284.8,1200,296.9,1260,303.3C1320,309.6,1380,309.1,1440,302.2C1500,295.2,1560,283.1,1620,276.7C1680,270.4,1740,270.9,1800,277.8C1860,284.8,1920,296.9,1980,303.3C2040,309.6,2100,309.1,2160,302.2C2220,295.2,2280,283.1,2340,276.7C2400,270.4,2460,270.9,2520,277.8C2580,284.8,2640,296.9,2700,303.3C2760,309.6,2820,309.1,2880,302.2",
  "M0,394.4C60,406.8,120,406.5,180,393.7C240,380.9,300,358,360,345.6C420,333.2,480,333.5,540,346.3C600,359.1,660,382,720,394.4C780,406.8,840,406.5,900,393.7C960,380.9,1020,358,1080,345.6C1140,333.2,1200,333.5,1260,346.3C1320,359.1,1380,382,1440,394.4C1500,406.8,1560,406.5,1620,393.7C1680,380.9,1740,358,1800,345.6C1860,333.2,1920,333.5,1980,346.3C2040,359.1,2100,382,2160,394.4C2220,406.8,2280,406.5,2340,393.7C2400,380.9,2460,358,2520,345.6C2580,333.2,2640,333.5,2700,346.3C2760,359.1,2820,382,2880,394.4",
  "M0,481.8C60,476.6,120,461.4,180,450C240,438.6,300,432.9,360,438.2C420,443.4,480,458.6,540,470C600,481.4,660,487.1,720,481.8C780,476.6,840,461.4,900,450C960,438.6,1020,432.9,1080,438.2C1140,443.4,1200,458.6,1260,470C1320,481.4,1380,487.1,1440,481.8C1500,476.6,1560,461.4,1620,450C1680,438.6,1740,432.9,1800,438.2C1860,443.4,1920,458.6,1980,470C2040,481.4,2100,487.1,2160,481.8C2220,476.6,2280,461.4,2340,450C2400,438.6,2460,432.9,2520,438.2C2580,443.4,2640,458.6,2700,470C2760,481.4,2820,487.1,2880,481.8",
  "M0,544.5C60,527.9,120,510.7,180,508.3C240,506,300,518.9,360,535.5C420,552.1,480,569.3,540,571.7C600,574,660,561.1,720,544.5C780,527.9,840,510.7,900,508.3C960,506,1020,518.9,1080,535.5C1140,552.1,1200,569.3,1260,571.7C1320,574,1380,561.1,1440,544.5C1500,527.9,1560,510.7,1620,508.3C1680,506,1740,518.9,1800,535.5C1860,552.1,1920,569.3,1980,571.7C2040,574,2100,561.1,2160,544.5C2220,527.9,2280,510.7,2340,508.3C2400,506,2460,518.9,2520,535.5C2580,552.1,2640,569.3,2700,571.7C2760,574,2820,561.1,2880,544.5",
  "M0,647.8C60,652.6,120,648.4,180,639.1C240,629.7,300,616.9,360,612.2C420,607.4,480,611.6,540,620.9C600,630.3,660,643.1,720,647.8C780,652.6,840,648.4,900,639.1C960,629.7,1020,616.9,1080,612.2C1140,607.4,1200,611.6,1260,620.9C1320,630.3,1380,643.1,1440,647.8C1500,652.6,1560,648.4,1620,639.1C1680,629.7,1740,616.9,1800,612.2C1860,607.4,1920,611.6,1980,620.9C2040,630.3,2100,643.1,2160,647.8C2220,652.6,2280,648.4,2340,639.1C2400,629.7,2460,616.9,2520,612.2C2580,607.4,2640,611.6,2700,620.9C2760,630.3,2820,643.1,2880,647.8",
];

function WaveSet({
  paths,
  className,
}: {
  paths: string[];
  className: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 2880 720"
      preserveAspectRatio="none"
      fill="none"
    >
      <g stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

function HeroLines() {
  return (
    <div className="hero-field" aria-hidden="true">
      <WaveSet
        className="hero-silk hero-silk-a"
        paths={wavePaths.filter((_, index) => index % 2 === 0)}
      />
      <WaveSet
        className="hero-silk hero-silk-b"
        paths={wavePaths.filter((_, index) => index % 2 === 1)}
      />
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden pt-16" aria-labelledby="hero-title">
      <HeroLines />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col px-5 pt-8 pb-6 sm:min-h-[calc(100svh-4rem)] sm:px-8 sm:pt-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2.5 text-[11px] tracking-wide text-foreground">
            <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true" className="text-accent">
              <path
                d="M12 0c1.5 8 4 10.5 12 12-8 1.5-10.5 4-12 12C10.5 16 8 13.5 0 12 8 10.5 10.5 8 12 0Z"
                fill="currentColor"
              />
            </svg>
            Good ideas deserve good websites.
          </p>
          <p className="text-[11px] text-muted">Global</p>
        </div>

        <p
          aria-hidden="true"
          className="mt-5 font-display text-[clamp(7.5rem,34vw,26rem)] leading-[0.82] font-medium tracking-[-0.07em] text-foreground"
        >
          kudo
        </p>

        <div className="mt-8 flex flex-1 flex-col justify-end gap-10 lg:mt-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[30rem]">
            <h1
              id="hero-title"
              className="max-w-[34rem] font-display text-[clamp(1.65rem,2.5vw,2.35rem)] leading-[1.12] font-medium tracking-[-0.045em] whitespace-pre-line text-foreground"
            >
              {"Your business is good.\nYour website should be too."}
            </h1>
            <p className="mt-5 max-w-sm text-[15px] leading-8 text-muted">
              We design and build beautiful, functional websites that help businesses
              look their best, reach more people and get things moving online.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href="#contact">
                Let’s build your website
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <a
                href="#services"
                className="inline-flex h-12 items-center gap-2 px-2 text-sm font-medium text-foreground"
              >
                Take a closer look
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="w-full max-w-sm shrink-0">
            <div className="overflow-hidden rounded-sm bg-wash px-4 py-6">
              <Illustration image={heroIllustration} priority className="max-h-64" />
            </div>
            <figcaption className="mt-2 text-[11px] leading-relaxed text-muted">
              Illustration of design work. Not a client project.
            </figcaption>
          </figure>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-5 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            Professional websites starting at{" "}
            <span className="text-foreground">{siteConfig.startingPrice}</span>.
          </p>
          <p>
            {siteConfig.acceptingProjects
              ? "Taking new projects."
              : "Enquiry list open."}{" "}
            Concepts, until client work can be shared.
          </p>
        </div>
      </div>
    </section>
  );
}
