import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/ui/page-header";
import { PricingBoard } from "@/components/ui/pricing-card";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: `Website pricing from ${siteConfig.startingPrice}`,
  description: `A KUDO starter business website is ${siteConfig.startingPrice}. See what is included, what is quoted separately, and how payment and revisions work.`,
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <Container className="pb-24">
      <PageHeader
        eyebrow="Pricing"
        title={`${siteConfig.startingPrice}, and the edges of that number.`}
        lede="The starter fee is for a defined business website. Read what it covers, what it does not, and how we handle anything in between. Growth and custom work are quoted after we understand them."
        crumbs={[{ name: "Pricing", path: "/pricing" }]}
      />
      <PricingBoard />
    </Container>
  );
}
