"use client";

import { Button } from "@/components/ui/button";
import { whatsappHref } from "@/lib/site";

export function WhatsAppButton({
  message,
  children = "Continue on WhatsApp",
  className,
  variant = "secondary",
}: {
  message?: string;
  children?: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
}) {
  const href = whatsappHref(message);

  if (!href) return null;

  return (
    <Button href={href} external variant={variant} className={className}>
      {children}
    </Button>
  );
}
