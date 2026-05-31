export type LearningPath = {
  id: string;
  title: string;
  description: string;
  lessonSlugs: string[];
};

export const learningPaths: LearningPath[] = [
  {
    id: "start-from-zero",
    title: "Start From Zero",
    description: "Best for complete beginners who want to build intuition before interviews or advanced topics.",
    lessonSlugs: ["arrays", "stacks", "queues", "hash-tables", "sorting-basics", "binary-search"]
  },
  {
    id: "real-systems-mindset",
    title: "Real Systems Mindset",
    description: "For learners who already know some syntax and want to connect algorithms to software architecture.",
    lessonSlugs: ["arrays", "queues", "hash-tables", "trees", "graphs", "binary-search"]
  },
  {
    id: "creative-algorithms",
    title: "Creative Algorithms",
    description: "For learners excited by AI and game systems and wanting a motivating path into deeper topics.",
    lessonSlugs: ["recursion", "graphs", "pathfinding-in-games", "decision-trees-in-ai"]
  }
];

export function getPathById(id: string) {
  return learningPaths.find((path) => path.id === id) ?? null;
}
