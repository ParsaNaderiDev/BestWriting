import Link from "next/link";
import { Container } from "./container";
import { FadeIn } from "./motion/fade-in";
import type { Tool } from "@/data";

type StackShowcaseProps = {
  stacks: Array<{
    slug: string;
    title: string;
    description: string;
    overview?: string;
    tools: Tool[];
  }>;
};

export function StackShowcase({ stacks }: StackShowcaseProps) {
  return (
    <section className="bg-white py-20">
      <Container className="space-y-10">
        <FadeIn className="max-w-3xl space-y-4">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-400">
            Workflow recipes
          </span>
          <h2 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
            Curated stacks for different types of writers.
          </h2>
          <p className="text-lg leading-8 text-stone-600">
            Start faster with handpicked combinations of tools that pair well together for specific
            outcomes—from solo creators to enterprise content teams.
          </p>
        </FadeIn>
        <div className="space-y-10">
          {stacks.map((stack, index) => (
            <FadeIn
              key={stack.slug}
              className="group relative overflow-hidden rounded-[28px] border border-stone-200/70 bg-gradient-to-b from-white to-stone-50/80 p-6 shadow-[0_20px_40px_rgba(17,14,9,0.08)] transition hover:border-stone-200 hover:shadow-[0_24px_45px_rgba(17,14,9,0.12)] sm:p-10"
              delay={0.05 * index}
            >
              <div className="pointer-events-none absolute inset-x-0 -top-1 h-2 bg-gradient-to-r from-amber-400 via-transparent to-amber-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start">
                <div className="space-y-5">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-stone-400">
                    <span className="inline-flex rounded-full bg-stone-900/5 px-3 py-1 font-semibold text-stone-600">
                      Workflow recipe
                    </span>
                    <span className="font-semibold text-amber-500">#{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-semibold text-stone-900 sm:text-[26px]">{stack.title}</h3>
                    <p className="text-sm leading-6 text-stone-600 line-clamp-3">{stack.description}</p>
                  </div>
                  <Link
                    href={`/stacks/${stack.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 transition hover:text-amber-500"
                  >
                    View full workflow
                    <span aria-hidden>→</span>
                  </Link>
                </div>
                <div className="grid auto-rows-fr gap-3.5 sm:grid-cols-2">
                  {stack.tools.map((tool, toolIndex) => (
                    <FadeIn key={tool.slug} delay={0.12 + toolIndex * 0.06}>
                      <Link
                        href={`/stacks/${stack.slug}`}
                        className="flex h-full items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm font-semibold text-stone-700 transition hover:border-amber-300 hover:text-stone-900"
                      >
                        <span>{tool.name}</span>
                        <span className="text-xs font-medium text-amber-500">→</span>
                      </Link>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
