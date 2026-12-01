import type { MetadataRoute } from "next";
import { brand } from "@/lib/config";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: brand.siteUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}
