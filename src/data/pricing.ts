import type { Plan, Term } from "@/types/content";
import { siteConfig } from "@/lib/site";

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: siteConfig.startingPrice,
    priceNote: "USD or naira, for the agreed scope",
    description:
      "A professional business website for a company that needs a clear presence online, not a custom application.",
    featured: true,
    items: [
      "Up to five core pages",
      "Professional business website",
      "Responsive design",
      "Contact form",
      "WhatsApp integration",
      "Basic on-page SEO",
      "Deployment assistance",
    ],
    cta: "Start with Starter",
    budget: `Starter — ${siteConfig.startingPrice}`,
    enquiryType: "Business website",
  },
  {
    id: "growth",
    name: "Growth",
    price: "Custom quote",
    priceNote: "Scoped after a short conversation",
    description:
      "More pages, a richer set of sections, or a simple integration such as a booking link, a map, or a newsletter.",
    items: [
      "More than five pages",
      "Extra sections and content types",
      "Simple third-party links",
      "A written quote before design",
    ],
    cta: "Request a quote",
    budget: "Help me decide",
    enquiryType: "Business website",
  },
  {
    id: "custom",
    name: "Custom",
    price: "Custom quote",
    priceNote: "For shops and specialised work",
    description:
      "E-commerce, a specialised tool, or a site whose content and workflows need to be designed properly before anyone talks about a fee.",
    items: [
      "Online shops",
      "Specialised pages and flows",
      "Integrations beyond a form and WhatsApp",
      "A scope you can read before you commit",
    ],
    cta: "Talk it through",
    budget: "Help me decide",
    enquiryType: "E-commerce website",
  },
];

export const exclusions = [
  "Domain registration",
  "Hosting",
  "Business email",
  "Logo design",
  "Copywriting",
  "Photography",
  "Online payments and a product catalogue",
  "Booking systems and other third-party tools",
  "Pages beyond the five included in Starter",
  "Maintenance after launch",
  "Unlimited revisions or unlimited functionality",
];

export const commercialTerms: Term[] = [
  {
    title: "Scope",
    body: "The starter fee covers the inclusions listed for that package. Extra pages, features, and third-party tools are quoted before we build them. We do not treat the fee as a deposit toward an undefined website.",
  },
  {
    title: "Payment",
    body: "We agree the scope and a payment schedule in writing before work starts. The usual schedule is half when the scope is signed off, and half before the site goes live. If a project needs a different schedule, we say so before you commit.",
  },
  {
    title: "Revisions",
    body: "Starter includes two rounds of feedback on the design and one round of corrections once the site is ready to review. Further changes are quoted. There is no unlimited revision period.",
  },
  {
    title: "Timing",
    body: "Most starter websites take two to three weeks once we have your content and can reach you for feedback. We confirm a date before we start. Larger work takes longer.",
  },
  {
    title: "What you provide",
    body: "You provide the facts, words, and photos, unless we have quoted to write or art-direct them. We will not invent claims, reviews, or results for the site.",
  },
  {
    title: "After launch",
    body: "Deployment assistance means we help the agreed site go live and show you how to request changes. Ongoing maintenance is a separate arrangement, with its own scope.",
  },
];
