import type { MetadataRoute } from "next";

import { heroSlides } from "@/data/hero-slides";
import { aboutIllustration, serviceIllustrations } from "@/data/media";
import { projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/schema";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-27");

  const pages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: heroSlides.map((slide) => absoluteUrl(slide.src)),
    },
    {
      url: absoluteUrl("/services"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: Object.values(serviceIllustrations).map((item) =>
        absoluteUrl(item.src),
      ),
    },
    {
      url: absoluteUrl("/pricing"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/work"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      images: projects.map((project) => absoluteUrl(project.image.src)),
    },
    {
      url: absoluteUrl("/enquiry"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/about"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
      images: [absoluteUrl(aboutIllustration.src)],
    },
  ];

  return [
    ...pages,
    ...projects.map((project) => ({
      url: new URL(`/work/${project.slug}`, siteConfig.url).toString(),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.5,
      images: [absoluteUrl(project.image.src)],
    })),
  ];
}
