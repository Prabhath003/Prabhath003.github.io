import type { MetadataRoute } from "next";
import { NAV_ITEMS } from "@/lib/constants/navigation";
import { SITE } from "@/lib/constants/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV_ITEMS.map((item) => ({
    url: `${SITE.url}${item.href === "/" ? "/" : `${item.href}/`}`,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.7,
  }));
}
