import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Get listed on BestWriting",
  description:
    "Partner with BestWriting for premium directory placements, newsletter features, and launch spotlights.",
};

export default function GetListedPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner with us"
        title="Promote your writing tool with BestWriting."
        description="We offer premium placements, editorial spotlights, and dedicated newsletter features for tools that want to reach engaged writers and content leaders."
      />
      <section className="bg-white py-16">
        <Container className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-8 rounded-3xl border border-stone-200 bg-stone-50/60 p-8 shadow-inner">
            <h2 className="text-xl font-semibold text-stone-900">Packages</h2>
            <ul className="space-y-4 text-sm text-stone-600">
              <li>
                <strong className="text-stone-900">Launch Spotlight</strong> — Homepage feature + social
                promotion. Perfect for new releases.
              </li>
              <li>
                <strong className="text-stone-900">Category Takeover</strong> — Hero placement in a relevant
                category with custom copy and CTA.
              </li>
              <li>
                <strong className="text-stone-900">Newsletter Feature</strong> — Dedicated section in our monthly
                dispatch sent to 18k+ subscribers.
              </li>
            </ul>
            <p className="text-sm text-stone-600">
              Every partnership includes a review call, creative collaboration, and performance recap after the
              campaign.
            </p>
            <Link
              href="/submit"
              className="inline-flex items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:bg-amber-400"
            >
              Start with a listing →
            </Link>
          </div>
          <aside className="space-y-5 rounded-3xl border border-stone-200 bg-white/70 p-8">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-400">
              Audience snapshot
            </h3>
            <ul className="space-y-3 text-sm text-stone-600">
              <li>58% in-house content marketers</li>
              <li>23% freelance writers & consultants</li>
              <li>12% founders & CEOs</li>
              <li>7% product & ops leaders</li>
            </ul>
            <p className="text-xs text-stone-500">
              Ready to collaborate? Email{" "}
              <a href="mailto:partners@bestwriting.com" className="font-semibold text-stone-900">
                partners@bestwriting.com
              </a>
            </p>
          </aside>
        </Container>
      </section>
    </>
  );
}
