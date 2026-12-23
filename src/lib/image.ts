import createImageUrlBuilder from "@sanity/image-url";

import { dataset, projectId } from "./sanity";

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset });

/** An image field as stored in Sanity, including the editor's crop. */
export type SanityImage = {
  asset?: { _ref: string } | null;
  alt?: string | null;
  caption?: string | null;
  crop?: { top: number; bottom: number; left: number; right: number } | null;
  hotspot?: { x: number; y: number; width: number; height: number } | null;
};

const WIDTHS = [400, 800, 1200, 1600];

/**
 * Attributes for an <img> served by the Sanity CDN: responsive sizes, modern
 * formats, and dimensions so the page does not shift while images load.
 * Returns null while an image block has no uploaded file yet.
 */
export function imageAttributes(
  image: SanityImage | null | undefined,
  options: { sizes: string; aspectRatio?: number },
) {
  const file = image?.asset?._ref.match(/^image-\w+-(\d+)x(\d+)-(\w+)$/);
  if (!image || !file) return null;

  const { crop } = image;
  const source = { asset: image.asset!, crop, hotspot: image.hotspot };
  const width = Math.round(
    Number(file[1]) * (1 - (crop?.left ?? 0) - (crop?.right ?? 0)),
  );
  const ratio =
    options.aspectRatio ??
    width / (Number(file[2]) * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0)));
  const base = {
    alt: image.alt ?? "",
    width,
    height: Math.round(width / ratio),
  };

  // Vector files scale on their own, and resizing would freeze animated GIFs.
  if (file[3] === "svg" || file[3] === "gif") {
    return {
      ...base,
      src: builder.image(source).url(),
      srcSet: undefined,
      sizes: undefined,
    };
  }

  const url = (w: number) => {
    const resized = builder.image(source).width(w).auto("format");
    return options.aspectRatio
      ? resized
          .height(Math.round(w / ratio))
          .fit("crop")
          .url()
      : resized.fit("max").url();
  };
  const widths = WIDTHS.filter((w) => w < width);
  widths.push(Math.min(width, WIDTHS[WIDTHS.length - 1]));

  return {
    ...base,
    src: url(widths[widths.length - 1]),
    srcSet: [...new Set(widths)].map((w) => `${url(w)} ${w}w`).join(", "),
    sizes: options.sizes,
  };
}
