import Link from "next/link";
import { Container } from "./container";
import { FadeIn } from "./motion/fade-in";

export function CtaBanner() {
  return (
    <section className="py-24">
      <Container>
        <FadeIn className="relative overflow-hidden rounded-[2.5rem] border border-stone-200 bg-gradient-to-br from-stone-900 via-stone-800 to-amber-900 px-10 py-14 text-stone-50">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-500/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-pink-500/20 blur-3xl" />
          <div className="relative max-w-3xl space-y-6">
            <span className="text-sm font-semibold uppercase tracking-[0.4em] text-amber-200">
              Stay in the loop
            </span>
            <h2 className="font-display text-4xl font-semibold">
              Get the latest vetted writing tools in your inbox every month.
            </h2>
            <p className="text-lg text-stone-200">
              Join 18,000+ writers and content leaders who rely on BestWriting to cut through the noise
              and discover software that actually helps them ship better work.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="you@email.com"
                className="w-full rounded-full border border-transparent bg-white/10 px-5 py-4 text-sm text-white placeholder:text-stone-300 focus:border-white focus:outline-none focus:ring-2 focus:ring-amber-300/50"
              />
              <Link
                href="/newsletter"
                className="inline-flex items-center justify-center rounded-full bg-amber-400 px-10 py-2 text-sm text-nowrap font-bold text-stone-900 transition hover:bg-amber-300"
              >
                Subscribe free
              </Link>
            </div>
            <p className="text-xs text-stone-300">
              No spam. Just one thoughtful roundup with new tools, playbooks, and expert interviews.
            </p>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
