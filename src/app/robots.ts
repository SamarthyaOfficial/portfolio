import type { MetadataRoute } from "next";
import { site } from "@/data/content";

export default function robots(): MetadataRoute.Robots {
  const hasUrl = site.url.startsWith("http");
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(hasUrl ? { sitemap: `${site.url}/sitemap.xml` } : {}),
  };
}
