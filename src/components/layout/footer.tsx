import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Logo } from "@/components/ui/logo";
import { navigation } from "@/data/navigation";
import { siteConfig, whatsappHref } from "@/lib/site";

export function Footer() {
  const whatsapp = whatsappHref();

  return (
    <footer className="border-t border-border py-14">
      <Container className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            {siteConfig.tagline} Websites for Nigerian businesses, from{" "}
            {siteConfig.startingPrice}.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs font-medium tracking-[0.18em] text-muted uppercase">
            Pages
          </p>
          <ul className="mt-4 space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-foreground hover:text-accent-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-muted uppercase">
            Start
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/#contact" className="hover:text-accent-text">
                Enquiry form
              </Link>
            </li>
            {whatsapp ? (
              <li>
                <a
                  href={whatsapp}
                  className="hover:text-accent-text"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
            ) : null}
            <li>
              <Link href="/pricing" className="hover:text-accent-text">
                Pricing from {siteConfig.startingPrice}
              </Link>
            </li>
          </ul>
        </div>
      </Container>
      <Container className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p>© {siteConfig.copyrightYear} KUDO. Nigeria.</p>
          <p className="mt-2 max-w-md text-xs leading-relaxed">
            Illustrations from{" "}
            <a
              href="https://undraw.co/license"
              className="underline decoration-border underline-offset-2 hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              unDraw
            </a>
            . Free to use. They are references, not client work.
          </p>
        </div>
        <p>{siteConfig.proposition}</p>
      </Container>
    </footer>
  );
}
