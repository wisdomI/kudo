import { projectIllustrations } from "@/data/media";
import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "morning-oven",
    name: "Morning Oven",
    industry: "Food and retail",
    status: "concept",
    summary:
      "A concept for a neighbourhood bakery that needs to show the bread, the hours, and how to place an order.",
    description:
      "Morning Oven is a design concept for a small bakery. The site is five pages: a homepage, the bread, a visit page with hours, how ordering works, and contact. It is meant to be read on a phone by someone deciding whether to walk over.",
    approach:
      "The homepage leads with what is out of the oven and when the doors are open. Ordering is explained in a few lines, with WhatsApp as the next step, because that is how a shop like this actually takes requests. Nothing here is a client result.",
    services: ["Business website", "WhatsApp contact", "Five-page structure"],
    pages: ["Home", "The bread", "Visit", "Orders", "Contact"],
    palette: {
      bg: "#F6F1E8",
      fg: "#1C1915",
      accent: "#C4552A",
      muted: "#7A7168",
      card: "#EBE3D6",
    },
    image: projectIllustrations["morning-oven"],
    preview: {
      name: "Morning Oven",
      url: "morningoven.concept",
      headline: "Bread worth leaving the house for.",
      sub: "Baked before sunrise. On the counter from seven.",
    },
  },
  {
    slug: "halim-and-grey",
    name: "Halim & Grey",
    industry: "Professional services",
    status: "concept",
    summary:
      "A concept for a small practice that wants to look established without looking cold.",
    description:
      "Halim & Grey is a design concept for a professional services firm. The pages cover the practice, the people, how an engagement starts, a short notes section, and a consultation enquiry.",
    approach:
      "The type is quiet and the pages are short. A visitor should be able to tell what the practice does, who they would meet, and how to ask for a conversation. It is a study in restraint, not a record of a real firm.",
    services: ["Business website", "Practice structure", "Enquiry form"],
    pages: ["Home", "Practice", "People", "Notes", "Contact"],
    palette: {
      bg: "#F3F5F8",
      fg: "#1A2332",
      accent: "#1F4B99",
      muted: "#5E6A7A",
      card: "#E6EAF1",
    },
    image: projectIllustrations["halim-and-grey"],
    preview: {
      name: "Halim & Grey",
      url: "halimgrey.concept",
      headline: "Counsel, explained plainly.",
      sub: "A practice site with room to read and a clear way to begin.",
    },
  },
  {
    slug: "little-harbour",
    name: "Little Harbour",
    industry: "Education",
    status: "concept",
    summary:
      "A concept for a school website parents can use without hunting for term dates.",
    description:
      "Little Harbour is a design concept for a primary school. Admissions, term dates, school life, and contact are the core. The visitor we designed for is a parent on a phone, often in a hurry.",
    approach:
      "The important facts sit high on the page: when to apply, when term starts, and who to call. A real school would use its own photographs. The picture here is an illustration, not a campus KUDO has built for.",
    services: ["Business website", "Admissions structure", "Mobile-first layout"],
    pages: ["Home", "Admissions", "School life", "Term dates", "Contact"],
    palette: {
      bg: "#F3F7F4",
      fg: "#1A2B24",
      accent: "#1F7A4D",
      muted: "#5D6F66",
      card: "#E3EEE7",
    },
    image: projectIllustrations["little-harbour"],
    preview: {
      name: "Little Harbour",
      url: "littleharbour.concept",
      headline: "A school day, clearly set out.",
      sub: "Admissions, term dates, and a person to write to.",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
