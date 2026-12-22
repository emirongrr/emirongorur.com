export const dynamic = "force-static";

// Crawling stays open so that search engines can read the canonical links
// that point every page to the main site.
export function GET() {
  return new Response("User-agent: *\nAllow: /\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
