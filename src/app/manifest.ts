import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KUDO — Website design for Nigerian businesses",
    short_name: "KUDO",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAFC",
    theme_color: "#2684FF",
    lang: "en-NG",
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png", purpose: "any" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
