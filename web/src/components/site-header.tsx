'use client';

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { Container } from "./container";

const navLinks = [
  { label: "Tools Directory", href: "/tools" },
  { label: "Categories", href: "/categories" },
  { label: "Workflows", href: "/stacks" },
  { label: "Guides", href: "/guides" },
  { label: "Newsletter", href: "/newsletter" },
  { label: "Submit a Tool", href: "/submit" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-stone-900 transition hover:text-amber-600"
          >
            BestWriting
          </Link>
          <nav className="hidden items-center gap-4 text-sm font-medium text-stone-600 md:flex">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));
              return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "relative rounded-full px-3 py-2 transition hover:text-amber-600",
                  isActive && "text-stone-900"
                )}
              >
                {link.label}
                <span
                  className={clsx(
                    "pointer-events-none absolute inset-x-3 -bottom-[6px] h-[2px] rounded-full bg-amber-500 transition-opacity",
                    isActive ? "opacity-100" : "opacity-0"
                  )}
                  aria-hidden
                />
              </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-2 sm:gap-2.5">
          <Link
            href="/login"
            className="hidden text-sm font-medium text-stone-600 transition hover:text-amber-600 sm:inline-flex"
          >
            Log in
          </Link>
          <Link
            href="/get-listed"
            className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:bg-amber-400"
          >
            Get Listed
          </Link>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition hover:border-amber-300 hover:text-amber-600 md:hidden"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            <span className="sr-only">Menu</span>
            <div className="flex flex-col items-center justify-center gap-[6px]">
              <span
                className={clsx(
                  "h-[2px] w-6 rounded-full bg-current transition-transform duration-200",
                  isOpen && "translate-y-[8px] rotate-45"
                )}
              />
              <span
                className={clsx(
                  "h-[2px] w-6 rounded-full bg-current transition-opacity duration-200",
                  isOpen ? "opacity-0" : "opacity-100"
                )}
              />
              <span
                className={clsx(
                  "h-[2px] w-6 rounded-full bg-current transition-transform duration-200",
                  isOpen && "-translate-y-[8px] -rotate-45"
                )}
              />
            </div>
          </button>
        </div>
      </Container>
      <div
        className={clsx(
          "fixed inset-0 z-40 bg-stone-950/50 backdrop-blur-sm transition-opacity duration-200 md:hidden",
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={closeMenu}
      />
      <aside
        className={clsx(
          "fixed inset-x-4 top-20 z-50 flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl transition-all duration-200 md:hidden",
          isOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0 pointer-events-none"
        )}
      >
        <nav className="flex flex-col gap-2 text-base font-medium text-stone-700">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href || (link.href !== "/" && pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={clsx(
                  "rounded-2xl px-4 py-3 transition hover:bg-stone-100",
                  isActive && "bg-stone-900 text-stone-50"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="grid gap-3 text-sm">
          <Link
            href="/login"
            onClick={closeMenu}
            className="rounded-2xl border border-stone-200 px-4 py-3 font-semibold text-stone-700 transition hover:border-stone-300 hover:text-stone-900"
          >
            Log in
          </Link>
          <Link
            href="/get-listed"
            onClick={closeMenu}
            className="rounded-2xl bg-amber-500 px-4 py-3 text-center text-sm font-semibold text-stone-900 transition hover:bg-amber-400"
          >
            Get Listed
          </Link>
        </div>
      </aside>
    </header>
  );
}
