import type { MetadataRoute } from "next";
import { portfolio as p } from "@/lib/data";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${p.site.url}/sitemap.xml` };
}
