import Link from "next/link";
import clsx from "clsx";

type Crumb = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: Crumb[];
  className?: string;
};

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav className={clsx("text-sm text-stone-500", className)} aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link href={item.href} className="font-medium text-stone-600 transition hover:text-stone-900">
                  {item.label}
                </Link>
              ) : (
                <span className="text-stone-400">{item.label}</span>
              )}
              {!isLast && <span className="text-stone-300">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
