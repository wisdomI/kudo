import { faqs } from "@/data/faqs";
import { plans } from "@/data/pricing";
import type { Project, Service } from "@/types/content";
import { siteConfig } from "@/lib/site";

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.url).toString();
}

export function siteGraph() {
  const starter = plans.find((plan) => plan.id === "starter");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en-NG",
        publisher: { "@id": absoluteUrl("/#studio") },
      },
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": absoluteUrl("/#studio"),
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        slogan: siteConfig.tagline,
        image: absoluteUrl("/opengraph-image"),
        logo: absoluteUrl("/logo/kudo.png"),
        areaServed: {
          "@type": "Country",
          name: "Nigeria",
        },
        knowsLanguage: "en",
        priceRange: "$80 or ₦80,000+",
        ...(siteConfig.email ? { email: siteConfig.email } : {}),
        ...(siteConfig.whatsappNumber
          ? { telephone: `+${siteConfig.whatsappNumber}` }
          : {}),
        makesOffer: starter
          ? {
              "@type": "Offer",
              name: "Starter business website",
              url: absoluteUrl("/pricing"),
              priceSpecification: [
                {
                  "@type": "PriceSpecification",
                  price: "80",
                  priceCurrency: "USD",
                },
                {
                  "@type": "PriceSpecification",
                  price: "80000",
                  priceCurrency: "NGN",
                },
              ],
              description: `${starter.description} Includes ${starter.items.join(", ")}.`,
            }
          : undefined,
      },
    ],
  };
}

export function breadcrumbGraph(items: { name: string; path: string }[]) {
  const trail = [{ name: "Home", path: "/" }, ...items];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqGraph() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function serviceListGraph(services: Service[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "KUDO website services",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      description: service.summary,
      url: absoluteUrl(`/services#${service.slug}`),
    })),
  };
}

export function projectGraph(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    url: absoluteUrl(`/work/${project.slug}`),
    image: absoluteUrl(project.image.src),
    genre: project.industry,
    creator: { "@id": absoluteUrl("/#studio") },
  };
}
