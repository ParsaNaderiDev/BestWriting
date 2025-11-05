import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Contact BestWriting",
  description: "Get in touch with the BestWriting editorial and partnerships team.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Say hello to the BestWriting team."
        description="We’re always excited to hear from writers, creators, and tool builders. Send us a note and we’ll get back within a couple of days."
      />
      <section className="bg-white py-16">
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <form className="space-y-6 rounded-3xl border border-stone-200 bg-stone-50/70 p-8 shadow-inner">
            <div>
              <label className="text-sm font-semibold text-stone-700">Name</label>
              <input
                type="text"
                className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-stone-700">Email</label>
              <input
                type="email"
                className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-stone-700">How can we help?</label>
              <select className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200">
                <option>General question</option>
                <option>Partnership inquiry</option>
                <option>Press</option>
                <option>Listing update</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold text-stone-700">Message</label>
              <textarea
                rows={5}
                className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
              />
            </div>
            <button
              type="submit"
            className="w-full rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:bg-amber-400"
            >
              Send message
            </button>
          </form>
          <aside className="space-y-6 rounded-3xl border border-stone-200 bg-white/70 p-8 text-sm text-stone-600">
            <div>
              <h2 className="text-lg font-semibold text-stone-900">Email</h2>
              <p className="mt-2">
                <a href="mailto:hello@bestwriting.com" className="font-semibold text-stone-900">
                  hello@bestwriting.com
                </a>
              </p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-stone-900">Press kit</h2>
              <p className="mt-2">
                Need stats or quotes? Check the{" "}
                <a href="/brand" className="font-semibold text-stone-900">
                  brand assets →
                </a>
              </p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-stone-900">Office hours</h2>
              <p className="mt-2">Tuesdays and Thursdays, 1–4pm EST.</p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
