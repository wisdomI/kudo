import Image from "next/image";

import type { Illustration as IllustrationImage } from "@/types/content";
import { cn } from "@/lib/utils";

export function Illustration({
  image,
  className,
  priority = false,
}: {
  image: IllustrationImage;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      className={cn("mx-auto h-auto w-auto max-w-full", className)}
    />
  );
}
