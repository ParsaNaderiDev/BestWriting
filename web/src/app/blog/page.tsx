import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { getGuides } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "BestWriting blog",
  description:
    "Behind-the-scenes updates, product news, and community highlights from the BestWriting team.",
};

export default function BlogPage() {
  const guides = getGuides();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Stories and updates from the BestWriting team."
        description="Product updates, community spotlights, and behind-the-scenes notes from building the internet’s most trusted writing tools directory."
      />
      <section className="bg-white py-16">
        <Container className="space-y-10">
          <div className="grid gap-6 md:grid-cols-2">
            {guides.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col gap-3 rounded-3xl border border-stone-200 bg-stone-50/70 p-6 shadow-inner"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-400">
                  {post.category}
                </span>
                <h2 className="text-lg font-semibold text-stone-900">{post.title}</h2>
                <p className="text-sm text-stone-600">{post.description}</p>
                <Link href={`/guides/${post.slug}`} className="text-sm font-semibold text-stone-900">
                  Read more →
                </Link>
              </article>
            ))}
          </div>
          <div className="rounded-3xl border border-stone-200 bg-white/80 p-8 text-sm text-stone-600">
            <p>
              Want to contribute?{" "}
              <Link href="/contact" className="font-semibold text-stone-900">
                Pitch a story →
              </Link>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
