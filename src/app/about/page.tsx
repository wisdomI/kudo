import { Container } from "@/components/layout/container";
import { Illustration } from "@/components/ui/illustration";
import { PageHeader } from "@/components/ui/page-header";
import { aboutIllustration } from "@/data/media";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

const values = [
  {
    title: "Plain language",
    body: "If a sentence only makes sense to a developer, it does not belong on your website or in our emails.",
  },
  {
    title: "A price you can see",
    body: "The starter package has a number. Anything outside it is quoted before it becomes part of the job.",
  },
  {
    title: "The visitor first",
    body: "We design for the person trying to trust you, call you, or buy from you — usually on a phone.",
  },
  {
    title: "Finish the job",
    body: "A design file is not a website. We build it, help you review it, and help you put it live.",
  },
];

export const metadata = pageMetadata({
  title: "About the studio",
  description:
    "KUDO designs and builds websites for Nigerian businesses that want a professional site and a process they can follow. Starter websites begin at $80 or ₦80,000.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <Container className="pb-24">
      <PageHeader
        eyebrow="About"
        title="We like good ideas. We love seeing them online."
        lede="KUDO is a design and development studio for businesses, founders, and organisations in Nigeria who know they need a website and do not want the process to become a second job."
        crumbs={[{ name: "About", path: "/about" }]}
      />
      <figure className="mb-12">
        <div className="rounded-[1.75rem] bg-wash px-6 py-10">
          <Illustration image={aboutIllustration} priority className="max-h-96" />
        </div>
        <figcaption className="mt-2 text-xs leading-relaxed text-muted">
          An illustration of people working together. Not the KUDO team.
        </figcaption>
      </figure>
      <div className="grid gap-12 border-t border-border pt-12 lg:grid-cols-12">
        <div className="space-y-5 text-base leading-relaxed text-muted lg:col-span-7">
          <p>
            The problem is familiar. The business is real, the work is good, and
            the website is either missing or embarrassing on a phone. Agencies
            often answer that with a process you cannot see and a price you hear
            only at the end.
          </p>
          <p>
            KUDO starts with a number. A starter website is {siteConfig.startingPrice}.
            That buys a defined site: up to five pages, a design that works on a
            phone, a way for people to contact you, and help putting it live.
            Larger work is quoted. Domain, hosting, and email are not quietly
            folded into the fee.
          </p>
          <p>
            You do not need to know how a website is built. You need to know your
            customers. We turn that into pages, explain the decisions in ordinary
            language, and leave you with a site you can send to someone.
          </p>
          <p className="font-display text-2xl tracking-[-0.04em] text-accent-text">
            {siteConfig.proposition}
          </p>
        </div>
        <div className="lg:col-span-5">
          <ol className="space-y-8">
            {values.map((value, index) => (
              <li key={value.title}>
                <p className="text-sm text-muted">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-1 font-display text-2xl tracking-[-0.04em]">
                  {value.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{value.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="mt-14">
        <Button href="/#contact">Start a project</Button>
      </div>
    </Container>
  );
}
