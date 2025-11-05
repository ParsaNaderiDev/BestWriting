'use client';

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { Tool } from "@/data";

type ToolCardProps = {
  tool: Tool;
  variant?: "default" | "compact";
  disableLink?: boolean;
  href?: string;
};

const badgeStyles: Record<Tool["pricing"], string> = {
  free: "bg-emerald-100 text-emerald-700",
  freemium: "bg-sky-100 text-sky-700",
  paid: "bg-amber-100 text-amber-700",
  enterprise: "bg-stone-200 text-stone-700",
};

export function ToolCard({
  tool,
  variant = "default",
  disableLink = false,
  href,
}: ToolCardProps) {
  const baseClass =
    "group flex h-full w-full flex-col gap-4 rounded-3xl border border-stone-200 bg-white/80 transition hover:-translate-y-1 hover:border-amber-200 hover:shadow-[0_18px_30px_rgba(249,115,22,0.12)]";

  const sizingClass =
    variant === "compact"
      ? "p-5 md:flex-row md:items-center md:gap-4"
      : "p-6";
  const linkHref = href ?? `/tools/${tool.slug}`;

  const renderDescription =
    variant === "compact" ? (
      <div className="flex flex-col gap-1 text-xs text-stone-500 md:flex-1">
        <p className="font-semibold text-stone-700">{tool.features[0]}</p>
        <p className="hidden md:block">
          {tool.tags.slice(0, 2).join(" · ")}
          {tool.tags.length > 2 ? "…" : ""}
        </p>
      </div>
    ) : (
      <p className="text-sm leading-6 text-stone-600 line-clamp-3">{tool.description}</p>
    );

  const content = (
    <>
      <div
        className={clsx(
          "flex items-start gap-4",
          variant === "compact" && "md:flex-1 md:items-center md:gap-4"
        )}
      >
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-inner">
          <Image
            src={tool.logo}
            alt={tool.name}
            fill
            sizes="56px"
            className="object-contain p-2"
            priority={variant === "default"}
          />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold text-stone-900 decoration-amber-500/80 decoration-2 underline-offset-4 group-hover:underline">
              {tool.name}
            </h3>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[tool.pricing]}`}>
              {tool.pricing[0].toUpperCase() + tool.pricing.slice(1)}
            </span>
          </div>
          <p className="mt-1 text-sm text-stone-500">{tool.headline}</p>
        </div>
      </div>
      {renderDescription}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-2 text-amber-600">
          <span className="text-base font-semibold">{tool.rating.toFixed(1)}</span>
          <span className="text-xs text-stone-500">({tool.votes.toLocaleString()} reviews)</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {tool.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-500"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  if (disableLink) {
    return <div className={clsx(baseClass, sizingClass)}>{content}</div>;
  }

  return (
    <Link href={linkHref} className={clsx(baseClass, sizingClass)}>
      {content}
    </Link>
  );
}
