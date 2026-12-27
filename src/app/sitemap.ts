import type { MetadataRoute } from "next";
import { services, SITE_URL } from "@/lib/seo";

// Update this when page content changes. A build-time date would tell search
// engines that every page changed on every deploy.
const lastModified = "2026-12-26";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...services.map((service) => service.href),
    "/about",
    "/contact",
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}`, lastModified }));
}
