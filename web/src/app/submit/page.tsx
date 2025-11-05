import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Submit a writing tool",
  description:
    "Share your product with the BestWriting team for consideration in the curated writing tools directory.",
};

export default function SubmitPage() {
  return (
    <>
      <PageHero
        eyebrow="Submit a tool"
        title="Help us review the next great writing tool."
        description="Share your product for consideration in the BestWriting directory. We review each submission manually and respond within 5 business days."
      />
      <section className="bg-white py-16">
        <Container className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <form className="space-y-6 rounded-3xl border border-stone-200 bg-stone-50/70 p-8 shadow-inner">
            <div>
              <label className="text-sm font-semibold text-stone-700">Your name</label>
              <input
                type="text"
                required
                className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-stone-700">Work email</label>
              <input
                type="email"
                required
                className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-stone-700">Product name</label>
              <input
                type="text"
                required
                className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-stone-700">Product URL</label>
              <input
                type="url"
                required
                className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-stone-700">What problem do you solve?</label>
              <textarea
                rows={4}
                className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-stone-700">Which categories apply?</label>
              <select
                multiple
                className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
              >
                <option>AI Writing</option>
                <option>Editing</option>
                <option>Longform</option>
                <option>Marketing</option>
                <option>Research</option>
                <option>Planning</option>
              </select>
              <p className="mt-2 text-xs text-stone-500">
                Hold Command (⌘) or Control to select multiple categories.
              </p>
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:bg-amber-400"
            >
              Submit for review
            </button>
          </form>
          <aside className="space-y-5 rounded-3xl border border-stone-200 bg-white/70 p-8">
            <h2 className="text-lg font-semibold text-stone-900">Listing criteria</h2>
            <ul className="space-y-3 text-sm text-stone-600">
              <li>Clear value for writers, editors, or content teams.</li>
              <li>Transparent pricing and onboarding experience.</li>
              <li>A sustainable product with active support.</li>
              <li>Differentiated positioning—the directory is curated.</li>
            </ul>
            <p className="text-xs text-stone-500">
              Questions? Email{" "}
              <a href="mailto:hello@bestwriting.com" className="font-semibold text-stone-900">
                hello@bestwriting.com
              </a>
            </p>
          </aside>
        </Container>
      </section>
    </>
  );
}
