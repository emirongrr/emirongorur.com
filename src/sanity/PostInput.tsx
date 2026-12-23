import type { ObjectInputProps } from "sanity";

// Served by `npm run preview`, see scripts/preview.
const PREVIEW_URL = "http://localhost:3987";

/** Adds a preview button above the fields of a post. */
export function PostInput(props: ObjectInputProps) {
  const post = props.value as
    | { languange?: string; slug?: { current?: string } }
    | undefined;
  const slug = post?.slug?.current;
  const lng = post?.languange === "tr" ? "tr" : "en";

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 24,
          font: "13px/1.4 system-ui, sans-serif",
        }}
      >
        {slug ? (
          <a
            href={`${PREVIEW_URL}/${lng}/blog/${encodeURIComponent(slug)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "8px 14px",
              borderRadius: 4,
              background: "#2563eb",
              color: "#fff",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Önizle
          </a>
        ) : null}
        <span style={{ opacity: 0.7 }}>
          {slug
            ? "Bilgisayarında açılır. Önce terminalde: npm run preview"
            : "Önizleme için önce Slug alanını doldur."}
        </span>
      </div>
      {props.renderDefault(props)}
    </div>
  );
}
