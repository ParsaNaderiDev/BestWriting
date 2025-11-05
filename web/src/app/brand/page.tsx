import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "BestWriting brand assets",
  description: "Download official BestWriting logos and reference color palette guidelines.",
};

export default function BrandPage() {
  return (
    <>
      <PageHero
        eyebrow="Brand assets"
        title="BestWriting logos, colors, and usage guidelines."
        description="Use these assets when referencing BestWriting in your product or marketing materials. For custom requests, reach out to our team."
      />
      <section className="bg-white py-16">
        <Container className="space-y-12">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { name: "Primary logo", file: "/brand/bestwriting-logo-dark.svg" },
              { name: "Knockout logo", file: "/brand/bestwriting-logo-light.svg" },
              { name: "Monogram", file: "/brand/bestwriting-mark.svg" },
            ].map((asset) => (
              <div
                key={asset.name}
                className="flex flex-col items-center justify-between rounded-3xl border border-stone-200 bg-stone-50/70 p-6 shadow-inner"
              >
                <div className="h-32 w-full rounded-2xl border border-dashed border-stone-200 bg-white" />
                <div className="mt-6 space-y-2 text-center">
                  <h3 className="text-sm font-semibold text-stone-900">{asset.name}</h3>
                  <Link
                    href={asset.file}
                    className="text-xs font-semibold text-stone-600 transition hover:text-stone-900"
                  >
                    Download →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-3xl border border-stone-200 bg-white/80 p-8 text-sm text-stone-600">
            <h2 className="text-lg font-semibold text-stone-900">Color palette</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {[
                { name: "Sand", hex: "#F8F4EE" },
                { name: "Ink", hex: "#1A1A1A" },
                { name: "Highlight", hex: "#F97316" },
              ].map((color) => (
                <div key={color.name} className="space-y-2 rounded-2xl border border-stone-200 bg-stone-50/70 p-4">
                  <div
                    className="h-16 w-full rounded-xl border border-stone-200"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-stone-900">{color.name}</p>
                    <p className="text-xs text-stone-500">{color.hex}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
