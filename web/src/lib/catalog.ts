import { categories, guides, stacks, testimonials, tools } from "@/data";
import type { Category, Tool } from "@/data";

export function getAllTools() {
  return [...tools].sort((a, b) => b.rating - a.rating);
}

export function getFeaturedTools() {
  return [...tools]
    .sort((a, b) => {
      if (a.highlight && !b.highlight) return -1;
      if (!a.highlight && b.highlight) return 1;
      return b.rating - a.rating;
    })
    .slice(0, 6);
}

export function getToolBySlug(slug: string) {
  if (!slug) return undefined;
  const normalized = slug.toLowerCase();
  return tools.find((tool) => tool.slug.toLowerCase() === normalized);
}

export function getCategoryBySlug(slug: string) {
  if (!slug) return undefined;
  const normalized = slug.toLowerCase();
  return categories.find((category) => category.slug.toLowerCase() === normalized);
}

export function getToolsByCategory(slug: string) {
  if (!slug) return [];
  const normalized = slug.toLowerCase();
  return tools.filter((tool) =>
    tool.categories.some((categorySlug) => categorySlug.toLowerCase() === normalized)
  );
}

export function getPrimaryCategories(): Category[] {
  return categories;
}

export function getStackSections() {
  return stacks.map((section) => ({
    ...section,
    tools: section.toolSlugs
      .map((slug) => getToolBySlug(slug))
      .filter((tool): tool is Tool => Boolean(tool)),
  }));
}

export function getStackBySlug(slug: string) {
  if (!slug) return undefined;
  const normalized = slug.toLowerCase();
  const stack = stacks.find((item) => item.slug.toLowerCase() === normalized);
  if (!stack) return undefined;
  const tools = stack.toolSlugs
    .map((toolSlug) => getToolBySlug(toolSlug))
    .filter((tool): tool is Tool => Boolean(tool));
  return { ...stack, tools };
}

export function getAllStackSlugs() {
  return stacks.map((stack) => stack.slug);
}

export function getGuides() {
  return guides;
}

export function getGuideBySlug(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}

export function getTestimonials() {
  return testimonials;
}

export function getPopularTags(limit = 10) {
  const tagCount = new Map<string, number>();
  for (const tool of tools) {
    for (const tag of tool.tags) {
      tagCount.set(tag, (tagCount.get(tag) ?? 0) + 1);
    }
  }

  return [...tagCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([tag]) => tag);
}
