import type { Metadata } from "next";
import { DirectoryExplorer } from "@/components/directory-explorer";
import {
  getAllTools,
  getPrimaryCategories,
  getPopularTags,
} from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Writing tools directory",
  description:
    "Explore the complete BestWriting directory with filters for categories, pricing, ratings, and tags.",
};

export default function ToolsDirectoryPage() {
  const allTools = getAllTools();
  const categories = getPrimaryCategories();
  const popularTags = getPopularTags();

  return (
    <DirectoryExplorer
      tools={allTools}
      categories={categories}
      popularTags={popularTags}
    />
  );
}
