import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Everything is open, including to AI search crawlers. Old URLs must stay
// crawlable so search engines can see their permanent redirects.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
