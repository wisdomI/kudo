import { Button } from "@/components/ui/button";
import { Illustration } from "@/components/ui/illustration";
import { Container } from "@/components/layout/container";
import { heroIllustration } from "@/data/media";
import { siteConfig } from "@/lib/site";

const lineOne = ["Your", "business", "is", "good."];
const lineTwo = ["Your", "website", "should", "be", "too."];

export function HeroSection() {
  return (
    <section className="hero-atmosphere relative overflow-x-clip pt-28 pb-20 sm:pt-36 sm:pb-28">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3 text-xs font-medium tracking-[0.18em] text-muted uppercase">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            Your business deserves a good website.
          </p>
          <h1 className="mt-5 font-display text-[2.65rem] leading-[0.96] font-medium tracking-[-0.05em] text-balance sm:text-6xl lg:text-[4.6rem]">
            <span className="sr-only">
              Your business is good. Your website should be too.
            </span>
            <span aria-hidden="true" className="block">
              {lineOne.map((word, index) => (
                <span
                  key={word}
                  className="word-in"
                  style={{ animationDelay: `${0.05 * index}s` }}
                >
                  {word}
                  {index < lineOne.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </span>
            <span aria-hidden="true" className="mt-1 block">
              {lineTwo.map((word, index) => (
                <span
                  key={word}
                  className={word === "too." ? "word-in text-accent-text" : "word-in"}
                  style={{ animationDelay: `${0.28 + 0.05 * index}s` }}
                >
                  {word}
                  {index < lineTwo.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            We design and build beautiful, functional websites that help
            businesses look their best, reach more people and get things moving
            online.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact">Let’s build your website.</Button>
            <Button href="#services" variant="secondary">
              See what we do.
            </Button>
          </div>
          <p className="mt-6 text-sm text-foreground">
            Professional websites starting at{" "}
            <span className="font-medium">{siteConfig.startingPrice}</span>.
          </p>
        </div>

        <div className="lg:col-span-5">
          <figure className="float-y">
            <div className="rounded-lg bg-[#F4F5F8] px-6 py-8">
              <Illustration
                image={heroIllustration}
                priority
                className="max-h-[26rem]"
              />
            </div>
            <figcaption className="mt-3 text-xs leading-relaxed text-muted">
              Illustration of design work. Not a client project.
            </figcaption>
          </figure>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-xs">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              {siteConfig.acceptingProjects
                ? "Taking new projects"
                : "Enquiry list open"}
            </p>
            <p className="rounded-md bg-foreground px-3 py-2 text-background">
              <span className="block text-[10px] tracking-[0.14em] uppercase opacity-70">
                From
              </span>
              <span className="font-display text-lg tracking-[-0.04em]">
                {siteConfig.startingPrice}
              </span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
