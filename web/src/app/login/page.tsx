import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "BestWriting login",
  description: "Sign in to manage saved writing tools, collections, and newsletter preferences.",
};

export default function LoginPage() {
  return (
    <>
      <PageHero
        eyebrow="Account"
        title="Access your BestWriting workspace."
        description="Manage saved tools, collections, and newsletter preferences. Accounts are rolling out gradually—join the waitlist to be notified."
      />
      <section className="bg-white py-16">
        <Container className="max-w-lg space-y-6 rounded-3xl border border-stone-200 bg-stone-50/70 p-8 shadow-inner">
          <input
            type="email"
            placeholder="Email address"
            className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 focus:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-200"
          />
          <button
            type="button"
            className="w-full rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:bg-amber-400"
          >
            Log in
          </button>
          <p className="text-xs text-stone-500">
            Don&apos;t have access yet?{" "}
            <Link href="/newsletter" className="font-semibold text-stone-900">
              Join the waitlist →
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
