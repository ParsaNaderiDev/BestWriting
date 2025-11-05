import { ComponentPropsWithoutRef, ElementType, PropsWithChildren } from "react";
import clsx from "clsx";

type ContainerProps<T extends ElementType> = PropsWithChildren<{
  className?: string;
  as?: T;
}> &
  Omit<ComponentPropsWithoutRef<T>, "className" | "children">;

export function Container<T extends ElementType = "div">({
  children,
  className,
  as,
  ...rest
}: ContainerProps<T>) {
  const Component = (as ?? "div") as ElementType;
  return (
    <Component
      className={clsx("mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12", className)}
      {...rest}
    >
      {children}
    </Component>
  );
}
