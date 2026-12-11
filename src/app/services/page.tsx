import Link from "next/link";

import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/seo/json-ld";
import { Illustration } from "@/components/ui/illustration";
import { PageHeader } from "@/components/ui/page-header";
import { serviceIllustrations } from "@/data/media";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { serviceListGraph } from "@/lib/schema";
import { enquiryHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Website design services in Nigeria",
  description:
    "Business websites, online shops, landing pages, portfolios, redesigns, and maintenance from KUDO. Each service is described in plain language, with a starter website from $80 or ₦80,000.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <Container className="pb-24">
      <PageHeader
        eyebrow="Services"
        title="The work, said plainly."
        lede="Each service is a kind of website, not a list of tools. If you are not sure which one you need, say so in the enquiry. That is a fine place to start."
        crumbs={[{ name: "Services", path: "/services" }]}
      />
      <JsonLd data={serviceListGraph(services)} />
      <div className="space-y-20">
        {services.map((service, index) => {
          const illustration =
            serviceIllustrations[service.slug as keyof typeof serviceIllustrations];

          return (
          <article
            key={service.slug}
            id={service.slug}
            className="scroll-mt-28 grid gap-8 border-t border-border pt-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <p className="text-sm text-muted">{String(index + 1).padStart(2, "0")}</p>
              <h2 className="mt-3 font-display text-3xl tracking-[-0.045em] sm:text-4xl">
                {service.title}
              </h2>
              <div className="mt-6 rounded-[1.75rem] bg-wash px-4 py-6">
                <Illustration image={illustration} className="max-h-64" />
              </div>
            </div>
            <div className="lg:col-span-8">
              <p className="text-lg leading-relaxed text-foreground">{service.summary}</p>
              <div className="mt-5 space-y-4">
                {service.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-foreground">
                <span className="font-medium">A good fit when </span>
                {service.fit}
              </p>
              <ul className="mt-6 space-y-2">
                {service.deliverables.map((item) => (
                  <li key={item} className="text-sm text-muted">
                    — {item}
                  </li>
                ))}
              </ul>
              <Link
                href={enquiryHref({ type: service.enquiryType })}
                className="mt-6 inline-flex h-11 items-center text-sm font-medium text-accent-text"
              >
                Enquire about this
              </Link>
            </div>
          </article>
          );
        })}
      </div>
    </Container>
  );
}
