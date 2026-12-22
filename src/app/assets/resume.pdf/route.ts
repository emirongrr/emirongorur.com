// The résumé was removed. 410 Gone makes search engines drop the old URL
// faster than a 404. Keep this route (and keep the URL out of robots.txt)
// until the file has disappeared from search results.
export const dynamic = "force-static";

export function GET() {
  return new Response("Gone", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, noarchive",
    },
  });
}
