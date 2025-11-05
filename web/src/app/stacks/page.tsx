import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/motion/fade-in";
import { getStackSections } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Workflow recipes for writers",
  description:
    "Curated combinations of writing, collaboration, and publishing tools tailored to different creative workflows.",
};

export default function StacksPage() {
  const stacks = getStackSections();

  return (
    <>
      <PageHero
        eyebrow="Workflow Recipes"
        title="Blueprints for shipping better work."
        description="Explore curated stacks that combine compatible tools—each with a recommended flow, key handoffs, and suggestions tailored to your team size."
      />
      <section className="bg-white py-16">
        <Container className="space-y-12">
          <FadeIn className="grid gap-12">
            {stacks.map((stack, index) => (
              <FadeIn
                key={stack.slug}
                delay={0.05 * index}
                className="rounded-[32px] border border-stone-200 bg-stone-50/70 p-8 shadow-inner"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-4">
                    <span className="inline-flex rounded-full bg-stone-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
                      Stack
                    </span>
                    <h2 className="text-2xl font-semibold text-stone-900">{stack.title}</h2>
                    <p className="max-w-2xl text-sm leading-6 text-stone-600">{stack.description}</p>
                    <Link
                      href={`/stacks/${stack.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 transition hover:text-amber-500"
                    >
                      View the playbook <span aria-hidden>→</span>
                    </Link>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:max-w-xl">
                    {stack.tools.map((tool) => (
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
              </FadeIn>
            ))}
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
