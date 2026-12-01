import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container className="py-32 sm:py-40">
      <p className="text-xs font-medium tracking-[0.18em] text-muted uppercase">
        404
      </p>
      <h1 className="mt-4 font-display text-4xl tracking-[-0.045em] sm:text-6xl">
        That page is not here.
      </h1>
      <p className="mt-4 max-w-md text-muted">
        The link may be old, or the page was never part of the site. The work
        and the pricing are still where you left them.
      </p>
      <div className="mt-8">
        <Button href="/">Back home</Button>
      </div>
    </Container>
  );
}
