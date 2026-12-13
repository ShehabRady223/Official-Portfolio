import type { MetadataRoute } from "next";
import { portfolio as p } from "@/lib/data";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: p.site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
