import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "About BestWriting",
  description:
    "Learn how BestWriting curates the top tools for writers and content teams through hands-on reviews.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Independent reviews for writers, by writers."
        description="BestWriting started as a shared spreadsheet of tools. Today it’s a trusted directory and editorial hub that helps thousands of storytellers stay sharp."
      />
      <section className="bg-white py-16">
        <Container className="space-y-10">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-3xl border border-stone-200 bg-stone-50/70 p-8 shadow-inner">
              <h2 className="text-xl font-semibold text-stone-900">Our promise</h2>
              <p className="mt-4 text-sm leading-6 text-stone-600">
                Every listing is evaluated on usefulness, clarity, support, and storytelling impact. We test
                tools with real workflows and publish only those we’d recommend to peers.
              </p>
            </div>
            <div className="rounded-3xl border border-stone-200 bg-stone-50/70 p-8 shadow-inner">
              <h2 className="text-xl font-semibold text-stone-900">What we believe</h2>
              <ul className="mt-4 space-y-3 text-sm text-stone-600">
                <li>Great writing is a craft supported by the right systems and tools.</li>
                <li>AI can accelerate creativity when paired with human judgment.</li>
                <li>Writers deserve honest, contextual recommendations—not hype.</li>
                <li>Learning from other practitioners beats generic tutorials.</li>
              </ul>
            </div>
          </div>
          <div className="rounded-3xl border border-stone-200 bg-white/80 p-8">
            <h3 className="text-lg font-semibold text-stone-900">Who’s behind BestWriting?</h3>
            <p className="mt-4 text-sm leading-6 text-stone-600">
              We are a distributed team of writers, editors, and marketing leaders who’ve built content engines
              at fast-growing startups and media companies. We collaborate with guest editors and operators to
              keep the directory honest and current.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
