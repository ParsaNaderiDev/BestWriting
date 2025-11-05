import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Container } from "@/components/container";
import { GuideCard } from "@/components/guide-card";
import { PageHero } from "@/components/page-hero";
import { getGuides } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Guides for modern writing teams",
  description:
    "Read playbooks on AI-assisted writing, content operations, and marketing strategy from the BestWriting editorial team.",
};

export default function GuidesPage() {
  const guides = getGuides();

  const topics = Array.from(new Set(guides.map((guide) => guide.category)));

  return (
    <>
      <PageHero
        eyebrow="Guides"
        title="Deep-dives on workflows that keep high-performing content teams shipping."
        description="Learn how modern teams use AI, documentation, and collaboration to move ideas from pitch to publish. Every guide includes practical templates and tool recommendations."
        align="center"
      />
      <section className="bg-white py-12">
        <Container className="space-y-10">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />
          <div className="flex flex-wrap gap-3 text-sm">
            {topics.map((topic) => (
              <span
                key={topic}
                className="rounded-full bg-stone-100 px-4 py-2 font-medium text-stone-600"
              >
                {topic}
              </span>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {guides.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
          <div className="rounded-3xl border border-stone-200 bg-stone-50/60 p-8 text-center text-sm text-stone-600">
            Want to share your process?{" "}
            <Link href="/contact" className="font-semibold text-stone-900">
              Pitch a guide →
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
