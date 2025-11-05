import Link from "next/link";
import type { Guide } from "@/data";

type GuideCardProps = {
  guide: Guide;
};

export function GuideCard({ guide }: GuideCardProps) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="group flex h-full flex-col gap-4 rounded-3xl border border-stone-200 bg-white/80 p-6 transition hover:-translate-y-1 hover:border-amber-200 hover:shadow-[0_18px_30px_rgba(63,50,32,0.12)]"
    >
      <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
        <span>{guide.category}</span>
        <span className="text-stone-300">•</span>
        <span>{guide.readTime}</span>
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-stone-900 decoration-amber-500/80 decoration-2 underline-offset-4 group-hover:underline">
          {guide.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-stone-600 line-clamp-3">{guide.description}</p>
      </div>
      <span className="text-sm font-semibold text-amber-600 transition group-hover:text-amber-500">
        Read the guide →
      </span>
    </Link>
  );
}
