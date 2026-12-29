"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { heroReelDuration, heroSlides } from "@/data/hero-slides";

export function HeroReel() {
  const [index, setIndex] = useState(0);
  const slide = heroSlides[index];

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setIndex((current) => (current + 1) % heroSlides.length);
    }, heroReelDuration);

    return () => window.clearInterval(timer);
  }, [index]);

  return (
    <figure className="hero-reel w-full shrink-0 lg:w-[330px]">
      <div
        className="relative h-[190px] overflow-hidden rounded-sm bg-band sm:h-[205px]"
        aria-roledescription="carousel"
        aria-label="Reference photographs of website work"
      >
        <div key={slide.src} className="hero-reel-frame absolute inset-0">
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            loading={index === 0 ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 330px, 100vw"
            className="object-cover"
          />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pt-10 pb-3.5 text-white">
            <span className="block text-[17px] tracking-[-0.03em]">{slide.title}</span>
            <span className="mt-1 block text-[10px]">{slide.detail}</span>
          </span>
        </div>
      </div>
      <figcaption className="mt-2 text-[11px] leading-relaxed text-muted">
        Photographs from Unsplash. They are references, not client work.
      </figcaption>
    </figure>
  );
}
