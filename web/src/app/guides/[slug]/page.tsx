import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { ToolCard } from "@/components/tool-card";
import { getGuideBySlug, getGuides, getToolsByCategory } from "@/lib/catalog";

const guideCategoryToSlug: Record<string, string> = {
  AI: "ai-writing",
  Productivity: "planning",
  Marketing: "marketing",
  Craft: "longform",
};

type GuidePageProps = {
  params: {
    slug: string;
  };
};

export function generateMetadata({ params }: GuidePageProps): Metadata {
  const guide = getGuideBySlug(params.slug);

  if (!guide) {
    return { title: "Guide not found" };
  }

  return {
    title: `${guide.title} — BestWriting guide`,
    description: guide.description,
  };
}

export function generateStaticParams() {
  return getGuides().map((guide) => ({
    slug: guide.slug,
  }));
}

export default function GuidePage({ params }: GuidePageProps) {
  const guide = getGuideBySlug(params.slug);

  if (!guide) {
    notFound();
  }

  const recommendedCategory = guideCategoryToSlug[guide.category];
  const recommendedTools = recommendedCategory
    ? getToolsByCategory(recommendedCategory).slice(0, 3)
    : [];

  return (
    <>
      <PageHero
        eyebrow="Guide"
        title={guide.title}
        description={guide.description}
      />
      <section className="bg-white py-12">
        <Container className="space-y-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Guides", href: "/guides" },
              { label: guide.title },
            ]}
          />
          <article className="prose prose-stone max-w-none border border-stone-200 bg-stone-50/60 p-8 shadow-inner lg:p-12">
            <p>
              This in-depth playbook walks through the systems and tooling we see successful teams use
              when tackling{" "}
              <strong>{guide.category.toLowerCase()}</strong> projects. We highlight process checkpoints,
              team rituals, and software pairings that consistently deliver results.
            </p>
            <h2>Inside this guide</h2>
            <ul>
              <li>Strategy frameworks to align stakeholders and keep expectations grounded.</li>
              <li>Checklists you can duplicate for your own roadmap, including PM-ready timelines.</li>
              <li>Tool recommendations and templates that work together out of the box.</li>
              <li>Advice from operators on what to measure and how to iterate quickly.</li>
            </ul>
            <h2>How to use it</h2>
            <p>
              Treat this guide as a blueprint: adapt the checklists, experiment with the recommended
              workflows, and invite your team to co-create. Most teams skim the process overview, clone the
              templates, and then revisit the advanced tactics when they&apos;re ready to scale.
            </p>
            <div className="rounded-3xl border border-stone-200 bg-white p-6">
              <h3 className="text-base font-semibold text-stone-900">Need help implementing?</h3>
              <p className="mt-2 text-sm text-stone-600">
                We offer private workshops for teams that want tailored recommendations.{" "}
                <Link href="/contact" className="font-semibold text-stone-900">
                  Get in touch →
                </Link>
              </p>
            </div>
          </article>
          {recommendedTools.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-stone-900">
                Tools featured in this guide
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                {recommendedTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
