import { Suspense } from "react";

import { ContactForm } from "@/components/forms/contact-form";
import { Container } from "@/components/layout/container";
import { ContactDetails } from "@/components/sections/contact-section";
import { PageHeader } from "@/components/ui/page-header";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Enquiry",
  description: `Tell KUDO about your business and the website you need. Starter websites are ${siteConfig.startingPrice}. You can also write to ${siteConfig.email}.`,
  path: "/enquiry",
});

export default function EnquiryPage() {
  return (
    <Container className="pb-24">
      <PageHeader
        eyebrow="Enquiry"
        title="Tell us about the business."
        lede="A name, what you do, and the kind of website you have in mind. We’ll reply with a next step, not a brochure."
        crumbs={[{ name: "Enquiry", path: "/enquiry" }]}
      />
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
        <ContactDetails />
        <Suspense
          fallback={
            <div className="min-h-[28rem] rounded-lg border border-border bg-surface" />
          }
        >
          <ContactForm />
        </Suspense>
      </div>
    </Container>
  );
}
