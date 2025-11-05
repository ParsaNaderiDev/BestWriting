import { Container } from "./container";
import { ToolCard } from "./tool-card";
import { FadeIn } from "./motion/fade-in";
import type { Tool } from "@/data";

type FeaturedToolsProps = {
  tools: Tool[];
};

export function FeaturedTools({ tools }: FeaturedToolsProps) {
  return (
    <section className="bg-white py-16">
      <Container className="space-y-8">
        <FadeIn className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-4">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-400">
              Editor&apos;s picks
            </span>
            <h2 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
              Hand-vetted favorites from the BestWriting team.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-stone-600">
            A shortlist of tools we&apos;d happily recommend to friends. Updated monthly as we test new
            products and workflows.
          </p>
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2">
          {tools.map((tool, index) => (
            <FadeIn key={tool.slug} delay={0.05 * index}>
              <ToolCard tool={tool} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
