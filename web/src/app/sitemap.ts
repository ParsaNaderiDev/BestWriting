import type { MetadataRoute } from "next";
import {
  getAllTools,
  getPrimaryCategories,
  getGuides,
  getAllStackSlugs,
} from "@/lib/catalog";

const baseUrl = "https://bestwriting-clone.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    "",
    "/categories",
    "/stacks",
    "/guides",
    "/newsletter",
    "/submit",
    "/get-listed",
    "/login",
    "/about",
    "/advertise",
    "/brand",
    "/contact",
    "/blog",
  ].map((path) => ({
    url: `${baseUrl}${path === "" ? "" : path}`,
    lastModified: new Date(),
  }));

  const categoryPages = getPrimaryCategories().map((category) => ({
    url: `${baseUrl}/categories/${category.slug}`,
    lastModified: new Date(),
  }));

  const toolPages = getAllTools().map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: new Date(),
  }));

  const guidePages = getGuides().map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: new Date(),
  }));

  const stackPages = getAllStackSlugs().map((slug) => ({
    url: `${baseUrl}/stacks/${slug}`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...categoryPages, ...toolPages, ...guidePages, ...stackPages];
}
