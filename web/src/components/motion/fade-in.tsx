"use client";

import { PropsWithChildren } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

type FadeInProps = PropsWithChildren<{
  delay?: number;
  y?: number;
  className?: string;
}>;

function useShouldReduceMotion() {
  const prefersReducedMotion = useReducedMotion();
  return useMemo(() => {
    if (typeof window !== "undefined") {
      return prefersReducedMotion || window.matchMedia("(max-width: 767px)").matches;
    }
    return prefersReducedMotion;
  }, [prefersReducedMotion]);
}

export function FadeIn({ children, delay = 0, y = 24, className }: FadeInProps) {
  const shouldReduceMotion = useShouldReduceMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.17, 0.55, 0.55, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
