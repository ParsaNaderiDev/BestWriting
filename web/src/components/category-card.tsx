import Link from "next/link";
import type { Category } from "@/data";

type CategoryCardProps = {
  category: Category;
};

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative flex h-full flex-col justify-between rounded-3xl border border-stone-200 bg-white/80 p-6 transition hover:-translate-y-1 hover:border-amber-200 hover:shadow-[0_18px_30px_rgba(63,50,32,0.12)]"
      style={{
        backgroundImage: `radial-gradient(circle at top, ${category.themeColor}12, transparent 65%)`,
      }}
    >
      <div className="flex flex-col gap-4">
        <span
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl font-semibold text-white shadow-md"
          style={{ backgroundColor: category.themeColor }}
        >
          {category.name.charAt(0)}
        </span>
        <div>
          <h3 className="text-lg font-semibold text-stone-900 decoration-amber-500/80 decoration-2 underline-offset-4 group-hover:underline">
            {category.name}
          </h3>
          <p className="mt-2 text-sm leading-6 text-stone-600 line-clamp-3">{category.description}</p>
        </div>
      </div>
      <span className="mt-6 text-sm font-semibold text-amber-600 transition group-hover:text-amber-500">
        Explore tools →
      </span>
    </Link>
  );
}
