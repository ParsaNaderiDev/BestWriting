import type { StackSection } from "./types";

export const stacks: StackSection[] = [
  {
    slug: "solo-creator-stack",
    title: "Solo creator stack",
    description:
      "Essential tools to ideate, draft, and publish as a team of one—covering research, writing, editing, and distribution.",
    overview:
      "This stack keeps a nimble creator organized from first idea to shipped post. Lean on Obsidian to capture sparks, Jasper to accelerate drafting, Grammarly to polish, and Typefully to schedule distribution without leaving your flow.",
    idealFor: ["Newsletter authors", "Consultants and coaches", "Freelance marketers"],
    toolSlugs: ["obsidian", "jasper", "grammarly", "typefully"],
    workflow: [
      {
        step: "Capture & research",
        detail:
          "Use Obsidian to clip research, connect ideas with backlinks, and surface supporting examples before you start writing.",
      },
      {
        step: "Draft & ideate",
        detail:
          "Lean on Jasper to generate outlines, messaging variations, and first drafts that still feel like you.",
      },
      {
        step: "Polish & package",
        detail:
          "Run drafts through Grammarly to tighten language, nail tone, and keep your voice consistent.",
      },
      {
        step: "Publish & iterate",
        detail:
          "Schedule threads and announcements in Typefully, then review analytics to guide your next iteration.",
      },
    ],
  },
  {
    slug: "in-house-content-team",
    title: "In-house content team",
    description:
      "Balance collaboration and governance with tools that keep briefs, drafts, and approvals in sync.",
    overview:
      "Pair Notion’s shared docs with Surfer’s SEO insights, Descript’s multimedia editor, and Grammarly’s quality guardrails to ship high-impact content as a team without losing visibility into the process.",
    idealFor: ["Content leaders", "Marketing teams", "B2B editorial crews"],
    toolSlugs: ["notion", "surfer", "descript", "grammarly"],
    workflow: [
      {
        step: "Plan campaigns",
        detail:
          "Map briefs, deadlines, and owners in Notion with synced databases so everyone has the same source of truth.",
      },
      {
        step: "Build outlines",
        detail:
          "Use Surfer to generate keyword-backed outlines and content scores that guide writers before they draft.",
      },
      {
        step: "Create content",
        detail:
          "Draft and edit multimedia assets in Descript—perfect for turning webinars and interviews into articles.",
      },
      {
        step: "Quality control",
        detail:
          "Run final drafts through Grammarly with your brand style guide to ensure tone, clarity, and consistency.",
      },
    ],
  },
  {
    slug: "author-longform-workflow",
    title: "Author & longform workflow",
    description:
      "Structure chapters, manage revisions, and stay organized from messy first draft to polished manuscript.",
    overview:
      "This stack helps longform writers move between outlining, deep writing, and revision without losing momentum. Scrivener keeps structure in focus, Obsidian wrangles research, and Hemingway provides the final clarity pass.",
    idealFor: ["Non-fiction authors", "Memoirists", "Course creators"],
    toolSlugs: ["scrivener", "obsidian", "hemingway"],
    workflow: [
      {
        step: "Outline chapters",
        detail:
          "Break your manuscript into manageable sections in Scrivener’s binder view and rearrange chapters with ease.",
      },
      {
        step: "Collect research",
        detail:
          "Store interviews, references, and exploratory notes in Obsidian with links that surface related insights.",
      },
      {
        step: "Draft in focus",
        detail:
          "Use Scrivener’s composition mode for distraction-free writing while keeping research a click away.",
      },
      {
        step: "Revise for clarity",
        detail:
          "Send chapters through Hemingway to tighten prose, fix passive voice, and improve readability before edits.",
      },
    ],
  },
];
