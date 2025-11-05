import type { Metadata } from "next";
import Link from "next/link";
import { CategoryHighlights } from "@/components/category-highlights";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { getPrimaryCategories, getToolsByCategory } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Browse writing tool categories",
  description:
    "Explore curated categories of writing tools spanning AI, editing, research, publishing, and more. Compare top products in each segment.",
};

export default function CategoriesPage() {
  const categories = getPrimaryCategories();

  return (
    <>
      <PageHero
        eyebrow="Categories"
        title="Find the best tool for every part of your writing process."
        description="Browse curated collections of writing, editing, planning, and publishing tools. Each category is hand-reviewed with top recommendations to help you choose confidently."
      />
      <CategoryHighlights categories={categories} />
      <section className="bg-white py-20">
        <Container className="space-y-12">
          {categories.map((category) => {
            const topTools = getToolsByCategory(category.slug).slice(0, 3);
            return (
              <div
                key={category.slug}
                className="rounded-3xl border border-stone-200 bg-stone-50/60 p-8 shadow-inner"
              >
                <div className="flex flex-col gap-4 border-b border-dashed border-stone-200 pb-6 md:flex-row md:items-end md:justify-between">
                  <div className="space-y-3">
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-semibold text-white shadow-md"
                      style={{ backgroundColor: category.themeColor }}
                    >
                      {category.name.charAt(0)}
                    </span>
                    <div>
                      <h2 className="text-2xl font-semibold text-stone-900">{category.name}</h2>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="text-sm font-semibold text-stone-600 transition hover:text-stone-900"
                  >
                    View full list →
                  </Link>
                </div>
                <div className="mt-6 grid gap-3 md:grid-cols-3">
                  {topTools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm font-semibold text-stone-700 transition hover:border-amber-300 hover:text-stone-900"
                    >
                      <span>{tool.name}</span>
                      <span className="text-xs font-medium text-amber-500">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </Container>
      </section>
    </>
  );
}
