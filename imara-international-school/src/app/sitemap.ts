import type { MetadataRoute } from "next";
import { articles } from "@/content/journal";
import { projects } from "@/content/projects";
import { nav, site } from "@/content/site";
import { stages } from "@/content/stages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    ...nav.map(({ href }) => href),
    ...stages.map(({ slug }) => `/learning/${slug}`),
    "/projects",
    ...projects.map(({ slug }) => `/projects/${slug}`),
    ...articles.map(({ slug }) => `/journal/${slug}`),
    "/privacy",
  ].map((path) => ({ url: `${site.url}${path}` }));
}
