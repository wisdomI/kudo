import type { Service } from "@/types/content";

export const services: Service[] = [
  {
    slug: "business-websites",
    title: "Business websites",
    summary:
      "A proper home for the business: what you do, why it matters, and a clear way for people to reach you.",
    enquiryType: "Business website",
    paragraphs: [
      "Most of the businesses we have in mind are already known to their customers through word of mouth, Instagram, or a WhatsApp chat. A website gives that same business a place that looks considered and stays open when the status expires.",
      "A KUDO business site is usually a handful of pages: home, about, the work or the offer, and contact. It is written for a person who does not want a tour of your software. They want to know if you can help them, and how to start.",
    ],
    fit: "Shops with a physical address, practices, churches, studios, and anyone who needs a credible page to send people to.",
    deliverables: [
      "A page structure agreed before design starts",
      "A responsive site for phones and larger screens",
      "A contact path, including WhatsApp where you want it",
      "Basic on-page titles and descriptions",
    ],
  },
  {
    slug: "ecommerce-websites",
    title: "E-commerce websites",
    summary:
      "A shop people can browse and buy from, with products, prices, and delivery notes set out properly.",
    enquiryType: "E-commerce website",
    paragraphs: [
      "Selling online is more than a catalogue with a button. Someone has to understand the products, the price, delivery, and what happens after they pay. We design that path so it feels as straightforward as buying from a person.",
      "Shops are quoted separately from the starter package. Payments, inventory, and delivery rules change the scope, and we would rather price that honestly than fold it into a flat fee.",
    ],
    fit: "Retailers who are ready to take orders on the web, not only to display a menu of products.",
    deliverables: [
      "A product structure that matches how you actually sell",
      "Clear prices, delivery notes, and a way to check out",
      "A design that still feels like your shop",
      "A written scope before build",
    ],
  },
  {
    slug: "landing-pages",
    title: "Landing pages",
    summary:
      "One strong page for a launch, an offer, or a campaign — built to explain it quickly and collect enquiries.",
    enquiryType: "Landing page",
    paragraphs: [
      "When there is one thing to say, a full website can get in the way. A landing page keeps the offer, the proof you actually have, and the next step on a single screen.",
      "We will not pad it with sections that exist only to look busy. If the page needs a form, a WhatsApp button, or both, that is the job.",
    ],
    fit: "Launches, events, admissions drives, service offers, and short campaigns.",
    deliverables: [
      "One focused page",
      "A single next step, clearly placed",
      "Copy structure you can follow even if you write the words yourself",
      "A layout that holds up on a phone",
    ],
  },
  {
    slug: "portfolio-websites",
    title: "Portfolio websites",
    summary:
      "A place for your work to speak, whether you are a studio, a photographer, a consultant, or an independent professional.",
    enquiryType: "Portfolio website",
    paragraphs: [
      "A portfolio should make the work easy to look at and easy to enquire about. The temptation is to add a page for every thought. We edit it down to the pieces that help someone decide to hire you.",
      "You keep ownership of the words. We help with the order, the pacing, and a site that does not fight the pictures.",
    ],
    fit: "Creatives, consultants, architects, photographers, and small studios.",
    deliverables: [
      "A selected set of projects, not an archive of everything",
      "Project pages with room for images and a short account of the work",
      "A contact path that sits next to the work",
      "A design that stays quiet enough for the projects",
    ],
  },
  {
    slug: "redesign",
    title: "Website redesign and revamp",
    summary:
      "If the current site looks tired, breaks on a phone, or no longer matches the business, we rebuild it with care.",
    enquiryType: "Redesign",
    paragraphs: [
      "A redesign starts by looking at what people actually use. Some pages deserve to stay. Some are only there because they were easy to add in 2019. We say which is which.",
      "We can work from your existing words and photographs, or quote separately if the content needs to be rewritten. The new site should feel like the business you are now.",
    ],
    fit: "Businesses with a site that is outdated, slow, hard to edit, or awkward on a phone.",
    deliverables: [
      "A review of the current site before a new structure is proposed",
      "A rebuilt design and a fresh build",
      "Redirects for pages that move, where the old addresses matter",
      "A launch plan so the change is not a surprise",
    ],
  },
  {
    slug: "maintenance",
    title: "Website maintenance and support",
    summary:
      "Someone to update pages, fix small issues, and keep an eye on the site after it goes live.",
    enquiryType: "Maintenance",
    paragraphs: [
      "A website still needs a person after launch. Text changes, a new photo, a form that stops sending, a page that should come down. Maintenance is that person, on an arrangement we agree.",
      "It is not an unlimited rebuild. We write down what the arrangement covers — updates, small fixes, or a regular check — and what would be a separate piece of work.",
    ],
    fit: "Teams who want a named place to send changes instead of learning a CMS under pressure.",
    deliverables: [
      "A written list of what is included",
      "A way to request changes",
      "Small fixes and content updates inside that list",
      "A clear line where a new feature becomes a quote",
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
