import Link from "next/link";
import { Container } from "./container";

const footerLinks = [
  {
    title: "Directory",
    links: [
      { label: "All tools", href: "/tools" },
      { label: "Popular searches", href: "/categories" },
      { label: "Workflow recipes", href: "/stacks" },
      { label: "AI writing tools", href: "/categories/ai-writing" },
      { label: "Editing tools", href: "/categories/editing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Advertise", href: "/advertise" },
      { label: "Brand assets", href: "/brand" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Guides", href: "/guides" },
      { label: "Newsletter", href: "/newsletter" },
      { label: "Submit a tool", href: "/submit" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-t-stone-200 bg-stone-100/60 py-12 text-sm text-stone-600">
      <Container className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <span className="text-lg font-semibold text-stone-900">BestWriting</span>
          <p className="mt-4 max-w-sm text-sm leading-6 text-stone-600">
            The independent guide to the best tools for authors, marketers, and content teams.
          </p>
          <p className="mt-6 text-xs text-stone-500">© {new Date().getFullYear()} BestWriting.</p>
        </div>
        {footerLinks.map((column) => (
          <div key={column.title}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
              {column.title}
            </h3>
            <ul className="mt-4 space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link className="transition hover:text-stone-900" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </footer>
  );
}
