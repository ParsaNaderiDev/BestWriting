import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Container } from "@/components/container";
import { ToolCard } from "@/components/tool-card";
import { getCategoryBySlug, getPrimaryCategories, getToolsByCategory } from "@/lib/catalog";

type CategoryPageProps = {
  params: {
    slug: string;
  };
};

export function generateMetadata({ params }: CategoryPageProps): Metadata {
  const slug = decodeURIComponent(params.slug);
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category not found",
    };
  }

  return {
    title: `${category.name} writing tools`,
    description: category.description,
  };
}

export function generateStaticParams() {
  return getPrimaryCategories().map((category) => ({
    slug: category.slug,
  }));
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const slug = decodeURIComponent(params.slug);
  const category = getCategoryBySlug(slug);

  if (!category) {
    redirect("/categories");
  }

  const currentCategory = category;

  const tools = getToolsByCategory(currentCategory.slug);
  const tags = Array.from(new Set(tools.flatMap((tool) => tool.tags))).slice(0, 12);

  return (
    <>
      <section
        className="py-20"
        style={{
          backgroundImage: `radial-gradient(circle at top, ${currentCategory.themeColor}20, transparent 65%)`,
        }}
      >
        <Container className="space-y-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Categories", href: "/categories" },
              { label: currentCategory.name },
            ]}
          />
          <div className="space-y-5">
            <span
              className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-semibold text-white shadow-lg"
              style={{ backgroundColor: currentCategory.themeColor }}
            >
              {currentCategory.name.charAt(0)}
            </span>
            <h1 className="font-display text-4xl font-semibold text-stone-900 sm:text-5xl">
              {currentCategory.name}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-stone-600">{currentCategory.description}</p>
          </div>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-3 text-sm">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-transparent bg-white/70 px-4 py-2 font-medium text-stone-600 shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </Container>
      </section>
      <section className="bg-white py-16">
        <Container className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-stone-900">
              {tools.length} tool{tools.length === 1 ? "" : "s"} in {currentCategory.name}
            </h2>
            <span className="text-sm text-stone-500">
              Sorted by rating • Updated {new Date().getFullYear()}
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {tools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
