import { AboutSection } from "@/components/sections/about-section";
import { ClosingSection } from "@/components/sections/closing-section";
import { ContactSection } from "@/components/sections/contact-section";
import { FAQSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WorkSection } from "@/components/sections/work-section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata({
    title: "Website design for Nigerian businesses",
    description:
      "KUDO designs and builds professional websites for businesses, founders, and organisations in Nigeria. Starter websites are $80 or ₦80,000, with a written scope, a contact form, and WhatsApp.",
    path: "/",
  }),
  title: {
    absolute: "Website design for Nigerian businesses — KUDO",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WorkSection />
      <ServicesSection />
      <ProcessSection />
      <PricingSection />
      <AboutSection />
      <TestimonialsSection />
      <FAQSection />
      <ClosingSection />
      <ContactSection />
    </>
  );
}