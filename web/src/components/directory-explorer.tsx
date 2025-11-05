"use client";

import { ChangeEvent, useMemo, useState } from "react";
import clsx from "clsx";
import { Category, Tool } from "@/data";
import { Container } from "./container";
import { ToolCard } from "./tool-card";
import { FadeIn } from "./motion/fade-in";

type DirectoryExplorerProps = {
  tools: Tool[];
  categories: Category[];
  popularTags: string[];
};

const pricingFilters = [
  { value: "all", label: "All pricing" },
  { value: "free", label: "Free" },
  { value: "freemium", label: "Freemium" },
  { value: "paid", label: "Paid" },
];

const sortOptions = [
  { value: "rating", label: "Top rated" },
  { value: "votes", label: "Most reviewed" },
  { value: "recent", label: "Newest tools" },
  { value: "name", label: "Alphabetical" },
];

export function DirectoryExplorer({ tools, categories, popularTags }: DirectoryExplorerProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [pricing, setPricing] = useState("all");
  const [sort, setSort] = useState("rating");

  const filtered = useMemo(() => {
    let result = tools;

    if (activeCategory) {
      result = result.filter((tool) => tool.categories.includes(activeCategory));
    }

    if (pricing !== "all") {
      result = result.filter((tool) => tool.pricing === pricing);
    }

    if (search.trim()) {
      const term = search.toLowerCase();
      result = result.filter((tool) => {
        return (
          tool.name.toLowerCase().includes(term) ||
          tool.headline.toLowerCase().includes(term) ||
          tool.description.toLowerCase().includes(term) ||
          tool.tags.some((tag) => tag.toLowerCase().includes(term))
        );
      });
    }

    const sorters: Record<string, (a: Tool, b: Tool) => number> = {
      rating: (a, b) => b.rating - a.rating,
      votes: (a, b) => b.votes - a.votes,
      recent: (a, b) => b.launchYear - a.launchYear,
      name: (a, b) => a.name.localeCompare(b.name),
    };

    return [...result].sort(sorters[sort]);
  }, [tools, activeCategory, pricing, search, sort]);

  const handlePricingChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setPricing(event.target.value);
  };

  const heroCategoryPills = categories.slice(0, 4);

  return (
    <section className="relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,#fef3c7,transparent_55%)]" />
      <Container className="space-y-12 py-20">
        <FadeIn className="max-w-3xl space-y-6">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
            Writing tools directory
          </span>
          <h1 className="font-display text-4xl font-semibold text-stone-900 sm:text-5xl">
            Discover the best writing software, curated by writers.
          </h1>
          <p className="text-lg leading-8 text-stone-600">
            Browse vetted tools for research, drafting, editing, and distribution. Filter by category,
            pricing, or search for exactly what your workflow needs.
          </p>
          <div className="flex flex-wrap gap-3">
            {heroCategoryPills.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() =>
                  setActiveCategory((current) => (current === category.slug ? null : category.slug))
                }
                className={clsx(
                  "rounded-full border px-4 py-2 text-sm font-medium transition",
                  activeCategory === category.slug
                    ? "border-stone-900 bg-stone-900 text-stone-50"
                    : "border-transparent bg-white/70 text-stone-700 hover:bg-white"
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        </FadeIn>

        <FadeIn
          className="rounded-3xl border border-stone-200 bg-white/80 p-6 backdrop-blur"
          delay={0.1}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
            <div className="relative flex-1">
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search for AI writing, story planning, grammar, or anything else…"
                className="w-full rounded-2xl border border-stone-200 bg-white px-5 py-4 text-sm text-stone-700 shadow-inner outline-none transition focus:border-stone-400 focus:ring-2 focus:ring-stone-200"
                aria-label="Search writing tools"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute inset-y-0 right-3 my-auto rounded-full bg-stone-200 px-2 py-1 text-xs text-stone-600 transition hover:bg-stone-300"
                >
                  Clear
                </button>
              )}
            </div>
            <select
              value={pricing}
              onChange={handlePricingChange}
              className="rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 shadow-inner focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
            >
              {pricingFilters.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 shadow-inner focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-5 overflow-x-auto pb-2">
            <div className="flex w-max items-center gap-3 pr-4 sm:w-auto sm:flex-wrap sm:pr-0">
              <button
                type="button"
                onClick={() => setActiveCategory(null)}
                className={clsx(
                  "whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold transition",
                  activeCategory === null
                    ? "border-stone-900 bg-stone-900 text-stone-50"
                    : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                )}
              >
                All categories
              </button>
              {categories.map((category) => (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() =>
                    setActiveCategory((current) => (current === category.slug ? null : category.slug))
                  }
                  className={clsx(
                    "whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold transition",
                    activeCategory === category.slug
                      ? "border-stone-900 bg-stone-900 text-stone-50"
                      : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                  )}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-stone-500">
            <span className="font-semibold text-stone-600">Popular tags:</span>
            <div className="flex flex-wrap gap-2">
              {popularTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSearch(tag)}
                  className="rounded-full bg-stone-100 px-3 py-1 font-medium text-stone-600 transition hover:bg-stone-200"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>
      </Container>

      <Container className="pb-12" as="div" id="directory">
        <FadeIn className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-stone-900">
              {filtered.length} tool{filtered.length === 1 ? "" : "s"} found
            </h2>
            {activeCategory && (
              <p className="text-sm text-stone-500">
                Filtering by{" "}
                <span className="font-medium">
                  {categories.find((category) => category.slug === activeCategory)?.name}
                </span>
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveCategory(null);
              setPricing("all");
              setSort("rating");
              setSearch("");
            }}
            className="hidden rounded-full border border-transparent bg-stone-200 px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-300 lg:inline-flex"
          >
            Reset filters
          </button>
        </FadeIn>
        <FadeIn className="grid gap-6 md:grid-cols-2" delay={0.1}>
          {filtered.map((tool, index) => (
            <FadeIn key={tool.slug} delay={0.12 + index * 0.03}>
              <ToolCard tool={tool} />
            </FadeIn>
          ))}
        </FadeIn>
        {filtered.length === 0 && (
          <FadeIn className="rounded-3xl border border-dashed border-stone-300 bg-white/70 p-10 text-center" delay={0.1}>
            <h3 className="text-lg font-semibold text-stone-800">No tools match that combination yet.</h3>
            <p className="mt-2 text-sm text-stone-500">
              Try adjusting your filters or suggest a tool you’d like to see listed.
            </p>
          </FadeIn>
        )}
      </Container>
    </section>
  );
}
