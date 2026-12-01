"use client";

import { useEffect } from "react";

import { Container } from "@/components/layout/container";
import { buttonStyles } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="py-32 sm:py-40">
      <h1 className="font-display text-4xl tracking-[-0.045em] sm:text-5xl">
        Something went wrong.
      </h1>
      <p className="mt-4 max-w-md text-muted">
        Try the page again. If it keeps failing, the enquiry form on the
        homepage is the reliable way through.
      </p>
      <button type="button" className={buttonStyles("primary", "mt-8")} onClick={reset}>
        Try again
      </button>
    </Container>
  );
}
