import type { Illustration } from "@/types/content";

export const aboutIllustration: Illustration = {
  src: "/images/illustrations/about.svg",
  alt: "Illustration of people working together. Not the KUDO team.",
  width: 936,
  height: 505,
};

export const serviceIllustrations = {
  "business-websites": {
    src: "/images/illustrations/business-websites.svg",
    alt: "Illustration of people putting a website together.",
    width: 876,
    height: 661,
  },
  "ecommerce-websites": {
    src: "/images/illustrations/ecommerce-websites.svg",
    alt: "Illustration of someone shopping on a phone.",
    width: 960,
    height: 556,
  },
  "landing-pages": {
    src: "/images/illustrations/landing-pages.svg",
    alt: "Illustration of a single web page laid out on a screen.",
    width: 800,
    height: 613,
  },
  "portfolio-websites": {
    src: "/images/illustrations/portfolio-websites.svg",
    alt: "Illustration of a portfolio website in a browser window.",
    width: 569,
    height: 381,
  },
  redesign: {
    src: "/images/illustrations/redesign.svg",
    alt: "Illustration of a website design being presented.",
    width: 637,
    height: 800,
  },
  maintenance: {
    src: "/images/illustrations/maintenance.svg",
    alt: "Illustration of two people working on a website together.",
    width: 799,
    height: 552,
  },
} satisfies Record<string, Illustration>;
