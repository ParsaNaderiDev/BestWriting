import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { ToolCard } from "@/components/tool-card";
import { FadeIn } from "@/components/motion/fade-in";
import { getAllStackSlugs, getStackBySlug } from "@/lib/catalog";

type StackPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return getAllStackSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: StackPageProps): Metadata {
  const stack = getStackBySlug(params.slug);
  if (!stack) {
    return {
      title: "Workflow not found",
    };
  }
  return {
    title: `${stack.title} workflow`,
    description: stack.overview,
  };
}

export default function StackPage({ params }: StackPageProps) {
  const stack = getStackBySlug(params.slug);

  if (!stack) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow="Workflow recipe"
        title={stack.title}
        description={stack.overview}
      />
      <section className="bg-white py-12">
        <Container className="space-y-12">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Workflow recipes", href: "/stacks" },
              { label: stack.title },
            ]}
          />
          <FadeIn className="grid gap-10 lg:grid-cols-[3fr_2fr]">
            <div className="space-y-8">
              <section className="space-y-4 rounded-[28px] border border-stone-200 bg-stone-50/70 p-8 shadow-inner">
                <h2 className="text-lg font-semibold text-stone-900">Who this stack serves</h2>
                <p className="text-sm leading-6 text-stone-600">
                  Designed for teams and creators that need to keep momentum without juggling a dozen tools.
                  These profiles tend to ship faster when workflow steps are clearly defined.
                </p>
                <ul className="grid gap-2 text-sm text-stone-600 sm:grid-cols-2">
                  {stack.idealFor.map((item) => (
                    <li key={item} className="flex items-center gap-2 rounded-2xl border border-stone-200 bg-white px-3 py-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
              <section className="space-y-6">
                <h2 className="text-lg font-semibold text-stone-900">Suggested workflow</h2>
                <div className="space-y-4">
                  {stack.workflow.map((step, index) => (
                    <FadeIn
                      key={step.step}
                      delay={0.05 * index}
                      className="rounded-3xl border border-stone-200 bg-white/80 p-6 shadow-sm"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-900 text-sm font-semibold text-white">
                          {(index + 1).toString().padStart(2, "0")}
                        </span>
                        <div className="space-y-2">
                          <h3 className="text-base font-semibold text-stone-900">{step.step}</h3>
                          <p className="text-sm leading-6 text-stone-600">{step.detail}</p>
                        </div>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </section>
            </div>
            <aside className="space-y-6">
              <div className="rounded-3xl border border-stone-200 bg-white/80 p-6 shadow-sm">
                <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
                  Stack tools
                </h2>
                <p className="mt-3 text-xs text-stone-500">
                  Each tool plays a specific role in the flow. Swap in alternatives if they match the brief.
                </p>
                <div className="mt-4 grid gap-3">
                  {stack.tools.map((tool, index) => (
                    <FadeIn key={tool.slug} delay={0.05 * index}>
                      <ToolCard tool={tool} variant="compact" />
                    </FadeIn>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-stone-200 bg-stone-50/70 p-6 shadow-inner">
                <h3 className="text-sm font-semibold text-stone-900">Need help customizing?</h3>
                <p className="mt-2 text-xs text-stone-600">
                  Book a workflow audit and we’ll tailor stack recommendations to your exact content pipeline.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center justify-center rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-stone-700"
                >
                  Talk to the team
                </Link>
              </div>
            </aside>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
