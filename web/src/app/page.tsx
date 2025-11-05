import { DirectoryExplorer } from "@/components/directory-explorer";
import { FeaturedTools } from "@/components/featured-tools";
import { CategoryHighlights } from "@/components/category-highlights";
import { StackShowcase } from "@/components/stack-showcase";
import { GuidesSection } from "@/components/guides-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { CtaBanner } from "@/components/cta-banner";
import {
  getAllTools,
  getFeaturedTools,
  getPrimaryCategories,
  getStackSections,
  getGuides,
  getTestimonials,
  getPopularTags,
} from "@/lib/catalog";

export default function HomePage() {
  const allTools = getAllTools();
  const featuredTools = getFeaturedTools();
  const categories = getPrimaryCategories();
  const stacks = getStackSections();
  const guides = getGuides();
  const testimonials = getTestimonials();
  const popularTags = getPopularTags();

  return (
    <>
      <DirectoryExplorer tools={allTools} categories={categories} popularTags={popularTags} />
      <FeaturedTools tools={featuredTools} />
      <CategoryHighlights categories={categories} />
      <StackShowcase stacks={stacks} />
      <GuidesSection guides={guides} />
      <TestimonialsSection testimonials={testimonials} />
      <CtaBanner />
    </>
  );
}
