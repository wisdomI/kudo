import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "eventhub",
    name: "Eventhub",
    industry: "Events",
    status: "live",
    summary:
      "A waitlist site for an event marketplace that connects clients with photographers, decorators, and caterers.",
    description:
      "Eventhub introduces an all-in-one platform for planning and running events. The homepage leads with the offer, a waitlist, and the vendor categories already on the platform.",
    approach:
      "The page is a single introduction: what the platform is, who it is for, and a way to join the waitlist. About and Contact sit in the header.",
    services: ["Marketing site", "Waitlist"],
    pages: ["Home", "About", "Contact"],
    url: "https://eventhub.global/",
    palette: {
      bg: "#F4F7FB",
      fg: "#12224A",
      accent: "#163A7A",
      muted: "#5C6B84",
      card: "#E7EEF8",
    },
    image: {
      src: "/images/work/eventhub.png",
      alt: "Homepage of Eventhub, with the headline The Future Of Event Management beside a photograph of a celebration.",
      width: 1440,
      height: 900,
    },
    preview: {
      name: "Eventhub",
      url: "eventhub.global",
      headline: "The Future Of Event Management.",
      sub: "Connect clients and vendors. Plan, manage, and run the event in one place.",
    },
  },
  {
    slug: "fetuga",
    name: "Fetuga",
    industry: "Portfolio",
    status: "live",
    summary:
      "Portfolio for Oladele Fetuga, a creative director and visual storyteller, with a full-screen opening and a project gallery.",
    description:
      "The Fetuga site opens on a full-screen film still and the name. Work, about, services, tools, and contact are the sections a visitor can move through.",
    approach:
      "The first screen is the picture and the name. The rest of the site is there for the work, the services, and a way to get in touch.",
    services: ["Portfolio website"],
    pages: ["Work", "About", "Services", "Tools", "Contact"],
    url: "https://deleport.vercel.app/",
    palette: {
      bg: "#111111",
      fg: "#F4F4F4",
      accent: "#F4F4F4",
      muted: "#B5B5B5",
      card: "#1C1C1C",
    },
    image: {
      src: "/images/work/fetuga.png",
      alt: "Homepage of the Oladele Fetuga portfolio, a dark landscape with the name in large white type.",
      width: 1440,
      height: 900,
    },
    preview: {
      name: "Fetuga",
      url: "deleport.vercel.app",
      headline: "Oladele Fetuga.",
      sub: "Creative director and visual storyteller.",
    },
  },
  {
    slug: "wisdom-iwunwa",
    name: "Wisdom Iwunwa",
    industry: "Portfolio",
    status: "live",
    summary:
      "A one-page portfolio for a frontend developer, with the navigation set down the side and the projects on the same page.",
    description:
      "Wisdom Iwunwa’s site is a single scrolling page. The navigation runs down the left edge. The opening introduces him, and the projects follow on the same page.",
    approach:
      "The page keeps the introduction, the tools, and the selected projects in one scroll, with a resume link in the corner.",
    services: ["Portfolio website"],
    pages: ["About", "Projects", "Services", "Testimonials", "Contact"],
    url: "https://wisdom-iwunwa.vercel.app/",
    palette: {
      bg: "#16181D",
      fg: "#F3F1EA",
      accent: "#8FCE4A",
      muted: "#B7B3A8",
      card: "#22262E",
    },
    image: {
      src: "/images/work/wisdom-iwunwa.png",
      alt: "Homepage of Wisdom Iwunwa’s portfolio, with an introduction, a side navigation, and a portrait.",
      width: 1440,
      height: 900,
    },
    preview: {
      name: "Wisdom Iwunwa",
      url: "wisdom-iwunwa.vercel.app",
      headline: "Hello World! I am Wisdom Iwunwa.",
      sub: "A frontend portfolio on one scrolling page.",
    },
  },
  {
    slug: "northwave",
    name: "NorthWave",
    industry: "Shop",
    status: "live",
    summary:
      "An online shop for NorthWave merchandise, with a catalogue, search, and a cart.",
    description:
      "The NorthWave site is a storefront. The homepage shows the current drop — shirts, caps, and other branded goods — with search, product groups, and a cart.",
    approach:
      "The first screen is the product and the offer. Home, the catalogue, and the blog are in the menu, and the cart stays in the header.",
    services: ["Online shop"],
    pages: ["Home", "Products", "Blog"],
    url: "https://northwavee.com/",
    palette: {
      bg: "#F7F4EE",
      fg: "#142033",
      accent: "#E07A1A",
      muted: "#5C6774",
      card: "#FFF8F0",
    },
    image: {
      src: "/images/work/northwave.png",
      alt: "Homepage of the NorthWave shop, showing branded shirts, caps, and the store logo.",
      width: 1440,
      height: 900,
    },
    preview: {
      name: "NorthWave",
      url: "northwavee.com",
      headline: "Tee sale starts now.",
      sub: "A shop for the NorthWave catalogue, with search and a cart.",
    },
  },
  {
    slug: "starrup",
    name: "StarrUp",
    industry: "Community",
    status: "live",
    summary:
      "A site for a growth community for women, with a free feed, a membership, mentorship, and a Cloud and DevOps academy.",
    description:
      "StarrUp is a personal and professional growth site. The homepage sets out the offer, and the menu leads to the community, the academy, mentorship, resources, and a way to partner.",
    approach:
      "The first screen is the headline and a way to start. The paths — the feed, the circle, the academy, and mentorship — are the rest of the site.",
    services: ["Community website"],
    pages: [
      "Home",
      "About",
      "The Starr Circle",
      "Cloud Academy",
      "Mentorship",
      "Resources",
    ],
    url: "https://thestarrup.com/",
    palette: {
      bg: "#FFF7FB",
      fg: "#1A1020",
      accent: "#E0007A",
      muted: "#6B5A66",
      card: "#FDE7F3",
    },
    image: {
      src: "/images/work/starrup.png",
      alt: "Homepage of StarrUp, with the headline Stop Limiting Yourself. Build What Matters. and a portrait.",
      width: 1440,
      height: 900,
    },
    preview: {
      name: "StarrUp",
      url: "thestarrup.com",
      headline: "Stop Limiting Yourself. Build What Matters.",
      sub: "A growth site with a feed, a membership, mentorship, and a Cloud academy.",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
