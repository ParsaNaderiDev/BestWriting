export type Category = {
  slug: string;
  name: string;
  description: string;
  themeColor: string;
};

export type Tool = {
  slug: string;
  name: string;
  headline: string;
  description: string;
  website: string;
  logo: string;
  categories: string[];
  tags: string[];
  pricing: "free" | "freemium" | "paid" | "enterprise";
  rating: number;
  votes: number;
  features: string[];
  launchYear: number;
  highlight?: string;
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  category: "Productivity" | "Craft" | "Marketing" | "AI";
  readTime: string;
};

export type Testimonial = {
  author: string;
  role: string;
  quote: string;
  avatar: string;
};

export type StackSection = {
  slug: string;
  title: string;
  description: string;
  overview: string;
  toolSlugs: string[];
  idealFor: string[];
  workflow: Array<{
    step: string;
    detail: string;
  }>;
};
