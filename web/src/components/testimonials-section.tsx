import { Container } from "./container";
import { TestimonialCard } from "./testimonial-card";
import { FadeIn } from "./motion/fade-in";
import type { Testimonial } from "@/data";

type TestimonialsSectionProps = {
  testimonials: Testimonial[];
};

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section className="bg-[radial-gradient(circle_at_top,#fce7f3,transparent_60%)] py-20">
      <Container className="space-y-10">
        <FadeIn className="max-w-3xl space-y-4">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-500">
            Loved by writers
          </span>
          <h2 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
            Trusted by thousands of writers, marketers, and creative teams.
          </h2>
          <p className="text-lg leading-8 text-stone-600">
            Professionals rely on BestWriting to evaluate software, stay sharp on new tools, and ship
            better work with confidence.
          </p>
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <FadeIn key={testimonial.author} delay={0.05 * index}>
              <TestimonialCard testimonial={testimonial} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
