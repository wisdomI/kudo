import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "KUDO — Good ideas deserve good websites",
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const socialTitle = `${title} — ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: { "en-NG": path },
    },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/twitter-image"],
    },
  };
}
