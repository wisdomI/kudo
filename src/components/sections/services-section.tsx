import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <Container>
        <SectionHeading
          index="02 — Services"
          title="Websites with a job to do."
          lede="Six ways we help a business show up properly. The words are about the outcome, not the toolchain."
        />
        <ul className="mt-10 border-t border-border">
          {services.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
