import { imageAttributes, type SanityImage } from "../../../sanity/lib/image";

/** The cover chosen in Studio, always 16:10. Renders nothing without one. */
export function CoverImage({
  image,
  sizes,
  priority = false,
  className,
}: {
  image: SanityImage | null;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const attributes = imageAttributes(image, { sizes, aspectRatio: 1.6 });
  if (!attributes) return null;

  return (
    // The Sanity CDN already resizes and converts the file.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...attributes}
      alt={attributes.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={className}
    />
  );
}
