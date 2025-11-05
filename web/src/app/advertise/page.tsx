import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Advertise with BestWriting",
  description:
    "Partner with BestWriting for newsletter features, category sponsorships, and editorial collaborations that reach engaged writers.",
};

export default function AdvertisePage() {
  return (
    <>
      <PageHero
        eyebrow="Advertise"
        title="Partner with BestWriting to reach 250k+ monthly readers."
        description="We collaborate with brands that empower writers, marketers, and content teams. Choose a package or build a custom activation with our editorial team."
      />
      <section className="bg-white py-16">
        <Container className="space-y-12">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Newsletter feature",
                price: "$2,500",
                description:
                  "Dedicated placement in our monthly dispatch with custom copy, CTA, and performance recap.",
              },
              {
                title: "Category sponsorship",
                price: "$3,800",
                description:
                  "Own a category page for a month with hero placement, badges, and social promotion.",
              },
              {
                title: "Editorial collab",
                price: "Custom",
                description:
                  "Co-create a guide, webinar, or template with our team and feature it in the directory.",
              },
            ].map((packageOption) => (
              <div
                key={packageOption.title}
                className="rounded-3xl border border-stone-200 bg-stone-50/70 p-8 shadow-inner"
              >
                <h3 className="text-lg font-semibold text-stone-900">{packageOption.title}</h3>
                <p className="mt-2 text-sm font-semibold text-amber-600">{packageOption.price}</p>
                <p className="mt-4 text-sm leading-6 text-stone-600">{packageOption.description}</p>
              </div>
            ))}
          </div>
          <div className="rounded-3xl border border-stone-200 bg-white/80 p-8 text-sm text-stone-600">
            <p>
              Ready to chat? Email{" "}
              <a href="mailto:partners@bestwriting.com" className="font-semibold text-stone-900">
                partners@bestwriting.com
              </a>{" "}
              or schedule a call with our team.
            </p>
            <Link
              href="/get-listed"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:bg-amber-400"
            >
              View listing guidelines →
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
