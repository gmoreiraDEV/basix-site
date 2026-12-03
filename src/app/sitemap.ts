import type { MetadataRoute } from "next";

const siteUrl = "https://basix-site-production.up.railway.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/stream", "/wellness", "/policy", "/terms"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));
}
