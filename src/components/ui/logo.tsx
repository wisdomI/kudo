import Image from "next/image";

import { cn } from "@/lib/utils";

export function Logo({
  className,
  alt = "KUDO",
  priority = false,
}: {
  className?: string;
  alt?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/logo/kudo.png"
      alt={alt}
      width={370}
      height={267}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      className={cn("h-10 w-auto sm:h-11", className)}
    />
  );
}
