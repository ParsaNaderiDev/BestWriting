import { Container } from "./container";
import { CategoryCard } from "./category-card";
import { FadeIn } from "./motion/fade-in";
import type { Category } from "@/data";

type CategoryHighlightsProps = {
  categories: Category[];
};

export function CategoryHighlights({ categories }: CategoryHighlightsProps) {
  return (
    <section className="bg-[radial-gradient(circle_at_center,#ede9fe,transparent_70%)] py-20">
      <Container className="space-y-10">
        <FadeIn className="max-w-3xl space-y-4">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
            Explore by need
          </span>
          <h2 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
            Every step of the writing process, covered.
          </h2>
          <p className="text-lg leading-8 text-stone-600">
            Whether you&apos;re outlining a novel or shipping daily newsletters, dive into categories that
            surface the most loved tools for the job.
          </p>
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <FadeIn key={category.slug} delay={0.05 * index}>
              <CategoryCard category={category} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
