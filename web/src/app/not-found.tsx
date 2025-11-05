import Link from "next/link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-[radial-gradient(circle_at_top,#fef3c7,transparent_70%)] py-24">
      <Container className="max-w-3xl space-y-8 text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.4em] text-amber-500">
          404
        </span>
        <h1 className="font-display text-4xl font-semibold text-stone-900">
          We couldn&apos;t find that page.
        </h1>
        <p className="text-lg text-stone-600">
          The link may be out of date, or the page might have moved. Browse the directory or head back to
          the homepage to keep exploring writing tools.
        </p>
        <div className="mx-auto grid gap-4 rounded-[28px] border border-stone-200 bg-white/80 p-6 text-left shadow-[0_18px_40px_rgba(17,14,9,0.12)] sm:grid-cols-2">
          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
              Quick links
            </h2>
            <ul className="space-y-2 text-sm text-stone-600">
              <li>
                <Link className="font-semibold text-stone-900 transition hover:text-amber-600" href="/tools">
                  Browse the tools directory →
                </Link>
              </li>
              <li>
                <Link className="font-semibold text-stone-900 transition hover:text-amber-600" href="/stacks">
                  Explore workflow recipes →
                </Link>
              </li>
              <li>
                <Link className="font-semibold text-stone-900 transition hover:text-amber-600" href="/guides">
                  Read guides & playbooks →
                </Link>
              </li>
              <li>
                <Link className="font-semibold text-stone-900 transition hover:text-amber-600" href="/contact">
                  Contact the team →
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-dashed border-stone-200 bg-stone-50/70 p-5 text-left text-sm text-stone-600">
            <p>
              Looking for a specific writing tool? Use filters for pricing, category, and tags to zero in on
              the exact solution your team needs.
            </p>
            <Link
              href="/tools"
              className="inline-flex w-full items-center justify-center rounded-full bg-amber-500 px-4 py-2 font-semibold text-stone-900 transition hover:bg-amber-400"
            >
              Go to filters
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:bg-amber-400"
          >
            Back to homepage
          </Link>
          <Link
            href="/categories"
            className="rounded-full border border-stone-200 px-6 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-300 hover:text-stone-900"
          >
            Explore categories
          </Link>
        </div>
      </Container>
    </section>
  );
}
