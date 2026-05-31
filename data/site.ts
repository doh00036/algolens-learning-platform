export type LessonCategory =
  | "DSA Fundamentals"
  | "Real-World Systems"
  | "Interview Prep"
  | "AI and Game Dev";

export type Topic = {
  slug: string;
  title: string;
  description: string;
  accent: string;
};

export const navLinks = [
  { href: "/topics", label: "Topics" },
  { href: "/learning-paths", label: "Learning Paths" },
  { href: "/practice", label: "Practice" },
  { href: "/about", label: "About" }
];

export const topics: Topic[] = [
  {
    slug: "dsa-fundamentals",
    title: "DSA Fundamentals",
    description: "Build the foundations with arrays, stacks, queues, trees, graphs, sorting, and recursion.",
    accent: "Core structures, clear mental models, and the patterns every developer keeps reusing."
  },
  {
    slug: "real-world-systems",
    title: "Real-World Systems",
    description: "See algorithms inside maps, recommendations, search, ranking, file systems, and scheduling.",
    accent: "The practical layer that answers where this idea actually shows up."
  },
  {
    slug: "interview-prep",
    title: "Interview Prep",
    description: "Practice the classic questions with intuition-first walkthroughs and less memorization.",
    accent: "Interview-focused, but still grounded in understanding rather than pattern collecting."
  },
  {
    slug: "ai-and-game-dev",
    title: "AI and Game Dev",
    description: "Explore pathfinding, decision trees, heuristics, and algorithmic thinking in creative systems.",
    accent: "Where algorithms feel dynamic, visual, and exciting."
  }
];

// Learning paths were moved to `data/learning-paths.ts` so they can use lesson slugs.

export const valueStrip = [
  "Visual lessons",
  "Real-world examples",
  "Interview-ready foundations",
  "AI and game-dev applications"
];

export const differentiators = [
  {
    title: "Not just theory",
    text: "Every lesson starts with intuition and plain language before moving into formal ideas."
  },
  {
    title: "Not just interview memorization",
    text: "Patterns are easier to remember when you understand why they work and where they appear."
  },
  {
    title: "Built for real understanding",
    text: "Software systems, AI, and game development give each topic a reason to matter."
  }
];
