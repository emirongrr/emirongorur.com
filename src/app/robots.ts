import type { MetadataRoute } from "next";
import { siteConfig } from "./config/site";

// Do not disallow /studio or the removed résumé here: a blocked URL can stay
// in the index because crawlers never get to see its noindex or 410 response.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
