import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Subscribe to the BestWriting Dispatch",
  description:
    "Join 18,000+ writers receiving a curated roundup of new tools, workflows, and interviews every month.",
};

export default function NewsletterPage() {
  return (
    <>
      <PageHero
        eyebrow="Newsletter"
        title="BestWriting Dispatch"
        description="One thoughtful email each month covering the best new writing tools, real-world workflows, and interviews with practitioners shipping standout content."
        align="center"
      />
      <section className="bg-white py-16">
        <Container className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <form className="space-y-6 rounded-3xl border border-stone-200 bg-stone-50/70 p-8 shadow-inner">
            <div>
              <label className="text-sm font-semibold text-stone-700">Email</label>
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-stone-700">Role</label>
              <select className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200">
                <option>Freelance writer</option>
                <option>In-house marketer</option>
                <option>Content lead</option>
                <option>Founder</option>
                <option>Student</option>
              </select>
            </div>
            <button
              type="submit"
            className="w-full rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:bg-amber-400"
            >
              Subscribe free
            </button>
            <p className="text-xs text-stone-500">
              We respect your inbox. Expect one email on the first Tuesday of every month.
            </p>
          </form>
          <aside className="space-y-4 rounded-3xl border border-stone-200 bg-white/70 p-8">
            <h2 className="text-lg font-semibold text-stone-900">What subscribers say</h2>
            <p className="text-sm text-stone-600">
              “It&apos;s the only newsletter where I find tools I haven&apos;t already seen on Product Hunt.” —{" "}
              <span className="font-medium">Sam, Head of Content</span>
            </p>
            <p className="text-sm text-stone-500">
              Want your tool featured? <Link href="/advertise" className="font-semibold text-stone-900">Advertise with us →</Link>
            </p>
          </aside>
        </Container>
      </section>
    </>
  );
}
