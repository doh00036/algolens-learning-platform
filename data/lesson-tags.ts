export const lessonTags: Record<string, string[]> = {
  arrays: ["arrays", "basics", "collections", "indexing", "memory"],
  stacks: ["stacks", "basics", "lifo", "undo", "parsing"],
  queues: ["queues", "basics", "fifo", "scheduling", "systems"],
  "hash-tables": ["hash-tables", "maps", "lookup", "caching", "keys"],
  "sorting-basics": ["sorting", "basics", "ranking", "ordering"],
  trees: ["trees", "hierarchy", "traversal", "structures"],
  graphs: ["graphs", "networks", "traversal", "systems", "paths"],
  recursion: ["recursion", "basics", "call-stack", "divide-and-conquer"],
  "binary-search": ["binary-search", "search", "sorted-data", "thresholds"],
  "dynamic-programming-intro": ["dynamic-programming", "optimization", "memoization", "tabulation"],
  "decision-trees-in-ai": ["decision-trees", "ai", "classification", "interpretability", "trees"],
  "pathfinding-in-games": ["pathfinding", "games", "graphs", "search", "bfs"],
  "flood-fill": ["games", "grid", "flood-fill", "search", "regions"],
  "a-star-pathfinding": ["games", "pathfinding", "a-star", "heuristics", "search"],
  "dijkstra-shortest-path": ["games", "graphs", "weighted-graphs", "shortest-path"],
  "minimax-and-alpha-beta": ["games", "ai", "search", "minimax", "pruning"],
  "spatial-hashing": ["games", "spatial", "broadphase", "lookup", "performance"],
  "collision-broadphase": ["games", "physics", "collision", "bounding-boxes", "performance"],
  "finite-state-machines": ["games", "state-machine", "behavior", "transitions", "ai"],
  "behavior-trees": ["games", "ai", "behavior-trees", "decision-making", "npc"],
  "topological-sort": ["graphs", "dependencies", "ordering", "build-systems", "games"],
  "procedural-generation": ["games", "generation", "randomness", "maps", "rules"]
};

export function defaultTagsForLesson(slug: string, category: string) {
  const base = lessonTags[slug] ?? [];
  const categoryTags =
    category === "AI and Game Dev"
      ? ["ai", "game-dev"]
      : category === "Interview Prep"
        ? ["interview-prep"]
        : category === "Real-World Systems"
          ? ["real-world", "systems"]
          : ["dsa"];

  return Array.from(new Set([...base, ...categoryTags]));
}
