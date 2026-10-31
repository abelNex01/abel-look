import type { ImageKey } from "@/lib/images";
import { IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";

type EditorialImageProps = {
  image: ImageKey | string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  width?: number;
  focal?: string;
};

export function EditorialImage({
  image,
  alt,
  className,
  priority = false,
  focal,
}: EditorialImageProps) {
  const src = (image in IMAGES) ? IMAGES[image as ImageKey] : image;
  const priorityAttribute = priority ? ({ fetchpriority: "high" } as Record<string, string>) : {};

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      style={focal ? { objectPosition: focal } : undefined}
      className={cn("h-full w-full object-cover", className)}
      {...priorityAttribute}
    />
  );
}
