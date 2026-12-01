import Link from "next/link";

import { cn } from "@/lib/utils";

export function buttonStyles(
  variant: "primary" | "secondary" = "primary",
  className?: string,
) {
  return cn(
    "btn inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-60",
    variant === "primary" &&
      "bg-accent text-accent-foreground hover:bg-accent-hover",
    variant === "secondary" &&
      "border border-border bg-surface text-foreground hover:bg-elevated",
    className,
  );
}

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
  external?: boolean;
  attention?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  external,
  attention,
  type = "button",
  disabled,
  onClick,
}: ButtonProps) {
  const classes = buttonStyles(variant, cn(className, attention && "cta-attention"));

  if (href && external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  if (href && (href.startsWith("#") || href.includes("#"))) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
