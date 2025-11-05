import { Container } from "./container";
import { GuideCard } from "./guide-card";
import { FadeIn } from "./motion/fade-in";
import type { Guide } from "@/data";

type GuidesSectionProps = {
  guides: Guide[];
};

export function GuidesSection({ guides }: GuidesSectionProps) {
  return (
    <section className="bg-white py-20">
      <Container className="space-y-10">
        <FadeIn className="max-w-3xl space-y-4">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-400">
            Guides & Playbooks
          </span>
          <h2 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
            Practical workflows from real content teams.
          </h2>
          <p className="text-lg leading-8 text-stone-600">
            Go behind the scenes with breakdowns on tooling, processes, and habits that keep modern
            writing teams shipping remarkable work.
          </p>
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2">
          {guides.map((guide, index) => (
            <FadeIn key={guide.slug} delay={0.05 * index}>
              <GuideCard guide={guide} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
