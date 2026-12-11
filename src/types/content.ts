export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  enquiryType: string;
  paragraphs: string[];
  fit: string;
  deliverables: string[];
};

export type Illustration = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Palette = {
  bg: string;
  fg: string;
  accent: string;
  muted: string;
  card: string;
};

export type Project = {
  slug: string;
  name: string;
  industry: string;
  status: "live" | "concept";
  summary: string;
  description: string;
  approach: string;
  services: string[];
  pages: string[];
  url?: string;
  palette: Palette;
  image: Illustration;
  preview: {
    name: string;
    url: string;
    headline: string;
    sub: string;
  };
};

export type Plan = {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  description: string;
  featured?: boolean;
  items: string[];
  cta: string;
  budget?: string;
  enquiryType?: string;
};

export type Term = {
  title: string;
  body: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type Testimonial = {
  name: string;
  business: string;
  quote: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  body: string;
};
