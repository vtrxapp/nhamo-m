import type { MetadataRoute } from "next";
import { articles } from "@/content/news";
import { site } from "@/content/site";
import { stages } from "@/content/stages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/our-school",
    ...stages.map(({ slug }) => `/academics/${slug}`),
    ...articles.map(({ slug }) => `/news/${slug}`),
    "/privacy",
  ].map((path) => ({ url: `${site.url}${path}` }));
}
