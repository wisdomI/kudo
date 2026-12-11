import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Logo } from "@/components/ui/logo";
import { navigation } from "@/data/navigation";
import { siteConfig, whatsappHref } from "@/lib/site";

export function Footer() {
  const whatsapp = whatsappHref();

  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {navigation
              .filter((item) => item.href !== "/")
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-muted hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            <Link href="/#contact" className="text-sm text-muted hover:text-foreground">
              Enquiry
            </Link>
            {whatsapp ? (
              <a
                href={whatsapp}
                className="text-sm text-muted hover:text-foreground"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            ) : null}
          </nav>
        </div>
      </Container>
      <Container className="mt-8 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-end sm:justify-between">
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
            . Hero photographs from{" "}
            <a
              href="https://unsplash.com/license"
              className="underline decoration-border underline-offset-2 hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              Unsplash
            </a>
            . Free to use. They are references, not client work.
          </p>
        </div>
        <p>{siteConfig.proposition}</p>
      </Container>
    </footer>
  );
}
