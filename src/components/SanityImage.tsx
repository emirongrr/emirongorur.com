import { imageAttributes, type SanityImage as Source } from "../lib/image";
import { site } from "../lib/site";

type Props = {
  image: Source | null | undefined;
  sizes: string;
  /** Width / height. The editor's own crop is kept when this is left out. */
  aspectRatio?: number;
  /** Used when the image has no alt text of its own. */
  alt?: string;
  /** Shown when no image was uploaded. */
  fallback?: string;
  priority?: boolean;
  className?: string;
};

/** An image from Sanity. Its CDN does the resizing and format conversion. */
export function SanityImage({
  image,
  sizes,
  aspectRatio,
  alt = "",
  fallback = site.fallbackCover,
  priority = false,
  className,
}: Props) {
  const attributes = imageAttributes(image, { sizes, aspectRatio });

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...(attributes ?? { src: fallback, width: 1200, height: 630 })}
      alt={attributes?.alt || alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={className}
    />
  );
}
