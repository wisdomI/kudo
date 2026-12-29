import { Mail, Phone } from "lucide-react";
import { Suspense } from "react";

import { Container } from "@/components/layout/container";
import { ContactForm } from "@/components/forms/contact-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { phoneLabel, siteConfig, whatsappHref } from "@/lib/site";

export function ContactDetails() {
  const whatsapp = whatsappHref();
  const phone = phoneLabel();

  return (
          <dl className="space-y-5 text-sm">
            <div>
              <dt className="text-xs tracking-[0.08em] text-muted uppercase">Email</dt>
              <dd className="mt-1.5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2.5 text-foreground underline-offset-2 hover:underline"
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-wash text-accent">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  {siteConfig.email}
                </a>
              </dd>
            </div>
            {phone ? (
              <div>
                <dt className="text-xs tracking-[0.08em] text-muted uppercase">
                  Phone / WhatsApp
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={whatsapp ?? `tel:+${siteConfig.whatsappNumber}`}
                    className="inline-flex items-center gap-2.5 text-foreground underline-offset-2 hover:underline"
                    {...(whatsapp
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-wash text-accent">
                      <Phone className="size-4" aria-hidden="true" />
                    </span>
                    {phone}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
        <div>
          <SectionHeading
            index="09 — Contact"
            title="Tell us about the business."
            lede="A name, what you do, and the kind of website you have in mind. We’ll reply with a next step, not a brochure."
          />
          <div className="mt-8">
            <ContactDetails />
          </div>
        </div>
        <Suspense
          fallback={
            <div className="min-h-[28rem] rounded-lg border border-border bg-surface" />
          }
        >
          <ContactForm />
        </Suspense>
      </Container>
    </section>
  );
}
