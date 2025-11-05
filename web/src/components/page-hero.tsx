import { ReactNode } from "react";
import { Container } from "./container";
import clsx from "clsx";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
};

export function PageHero({ eyebrow, title, description, align = "left" }: PageHeroProps) {
  return (
    <section className="bg-[radial-gradient(circle_at_top,#fde68a,transparent_70%)] py-20">
      <Container className={clsx("space-y-6", align === "center" && "text-center")}>
        {eyebrow && (
          <span className="text-sm font-semibold uppercase tracking-[0.4em] text-amber-500">
            {eyebrow}
          </span>
        )}
        <h1
          className={clsx(
            "font-display text-4xl font-semibold text-stone-900 sm:text-5xl",
            align === "center" && "mx-auto max-w-3xl"
          )}
        >
          {title}
        </h1>
        {description && (
          <div className={clsx("text-lg leading-8 text-stone-600", align === "center" && "mx-auto max-w-2xl")}>
            {description}
          </div>
        )}
      </Container>
    </section>
  );
}
