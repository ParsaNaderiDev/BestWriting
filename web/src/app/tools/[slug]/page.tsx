import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Container } from "@/components/container";
import { ToolCard } from "@/components/tool-card";
import { getToolBySlug, getCategoryBySlug, getToolsByCategory, getAllTools } from "@/lib/catalog";

type ToolPageProps = {
  params: {
    slug: string;
  };
};

export function generateMetadata({ params }: ToolPageProps): Metadata {
  const tool = getToolBySlug(decodeURIComponent(params.slug));

  if (!tool) {
    return { title: "Tool not found" };
  }

  return {
    title: `${tool.name} review`,
    description: tool.description,
    openGraph: {
      title: `${tool.name} — BestWriting review`,
      description: tool.description,
      url: `https://bestwriting-clone.example.com/tools/${tool.slug}`,
    },
  };
}

export function generateStaticParams() {
  return getAllTools().map((tool) => ({
    slug: tool.slug,
  }));
}

export default function ToolPage({ params }: ToolPageProps) {
  const tool = getToolBySlug(decodeURIComponent(params.slug));

  if (!tool) {
    redirect("/tools");
  }

  const currentTool = tool;

  const toolCategories = currentTool.categories
    .map((slug) => getCategoryBySlug(slug))
    .filter((category): category is NonNullable<ReturnType<typeof getCategoryBySlug>> => Boolean(category));

  const relatedTools = Array.from(
    new Map(
      currentTool.categories
        .flatMap((slug) => getToolsByCategory(slug))
        .filter((item) => item.slug !== currentTool.slug)
        .map((item) => [item.slug, item])
    ).values()
  ).slice(0, 4);

  return (
    <>
      <section className="bg-[radial-gradient(circle_at_top,#fce7f3,transparent_65%)] py-16">
        <Container className="space-y-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Tools directory", href: "/tools" },
              { label: currentTool.name },
            ]}
          />
          <div className="flex flex-col gap-10 rounded-3xl border border-stone-200 bg-white/80 p-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-6">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-inner">
                <Image src={currentTool.logo} alt={currentTool.name} fill sizes="80px" className="object-contain p-3" />
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-semibold text-stone-900">{currentTool.name}</h1>
                  <p className="text-lg text-stone-600">{currentTool.headline}</p>
                </div>
                <div className="flex flex-wrap gap-3 text-sm">
                  <span className="rounded-full bg-amber-100 px-3 py-1 font-medium text-amber-700">
                    {currentTool.pricing[0].toUpperCase() + currentTool.pricing.slice(1)}
                  </span>
                  <span className="rounded-full bg-stone-100 px-3 py-1 font-medium text-stone-600">
                    {currentTool.rating.toFixed(1)} rating • {currentTool.votes.toLocaleString()} reviews
                  </span>
                  <span className="rounded-full bg-sky-100 px-3 py-1 font-medium text-sky-700">
                    Founded in {currentTool.launchYear}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 text-sm">
                  {toolCategories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/categories/${category.slug}`}
                      className="rounded-full border border-stone-200 px-3 py-1 font-medium text-stone-600 transition hover:border-stone-300 hover:text-stone-900"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <Link
                href={currentTool.website}
                className="inline-flex items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:bg-amber-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit website
              </Link>
              <button
                type="button"
                className="rounded-full border border-stone-200 px-6 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-300 hover:text-stone-900"
              >
                Request review update
              </button>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-white py-16">
        <Container className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-stone-900">Why we like {currentTool.name}</h2>
              <p className="text-sm leading-6 text-stone-600">{currentTool.description}</p>
            </div>
            {currentTool.highlight && (
              <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-6 text-sm text-amber-900">
                <h3 className="text-base font-semibold">Standout detail</h3>
                <p className="mt-2 leading-6">{currentTool.highlight}</p>
              </div>
            )}
            <div>
              <h3 className="text-lg font-semibold text-stone-900">Key features</h3>
              <ul className="mt-4 grid gap-3 text-sm leading-6 text-stone-600 sm:grid-cols-2">
                {currentTool.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-2xl border border-stone-200 bg-stone-50/60 p-4"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-amber-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <aside className="space-y-6 rounded-3xl border border-stone-200 bg-stone-50/70 p-6">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-400">
                Tags
              </h3>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                {currentTool.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white px-3 py-1 font-medium text-stone-600">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-400">
                Alternatives
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-stone-600">
                {relatedTools.map((related) => (
                  <li key={related.slug}>
                    <Link
                      href={`/tools/${related.slug}`}
                      className="font-medium text-stone-600 transition hover:text-stone-900"
                    >
                      {related.name}
                    </Link>
                    <span className="text-stone-400"> — {related.headline}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>
      {relatedTools.length > 0 && (
        <section className="bg-stone-50/60 py-16">
          <Container className="space-y-8">
            <h2 className="text-2xl font-semibold text-stone-900">Tools writers also check out</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {relatedTools.map((related) => (
                <ToolCard key={related.slug} tool={related} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
