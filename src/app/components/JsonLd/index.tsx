export const JsonLd = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      // Escape "<" so that no string value can ever close the script tag.
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }}
  />
);
