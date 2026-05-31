export type ExerciseDifficulty = "Beginner" | "Intermediate";

export type ExerciseSolutionTab = {
  label: string;
  language?: string;
  code: string;
  description?: string;
};

export type Exercise = {
  id: string;
  lessonSlug: string;
  title: string;
  difficulty: ExerciseDifficulty;
  prompt: string;
  sampleInput?: string;
  sampleOutput?: string;
  hints: string[];
  solution: string;
  solutionTabs?: ExerciseSolutionTab[];
  solutionNotes?: string[];
};

export const exercises: Exercise[] = [
  {
    id: "arrays-two-sum",
    lessonSlug: "arrays",
    title: "Find a pair sum",
    difficulty: "Beginner",
    prompt:
      "Given an array of integers and a target, return true if any two numbers sum to the target.",
    sampleInput: "nums = [2, 7, 11, 15], target = 9",
    sampleOutput: "true",
    hints: ["Start with a simple double loop.", "Then consider a set/map to track what you need."],
    solution:
      "One approach uses a Set/HashSet: scan once; for each value, check whether (target - value) has appeared already.",
    solutionTabs: [
      {
        label: "TypeScript",
        language: "TypeScript",
        code: `function hasPairSum(nums: number[], target: number) {\n  const seen = new Set<number>();\n  for (const x of nums) {\n    const need = target - x;\n    if (seen.has(need)) return true;\n    seen.add(x);\n  }\n  return false;\n}\n\nconsole.log(hasPairSum([2, 7, 11, 15], 9)); // true`
      },
      {
        label: "Python",
        language: "Python",
        code: `def has_pair_sum(nums, target):\n    seen = set()\n    for x in nums:\n        need = target - x\n        if need in seen:\n            return True\n        seen.add(x)\n    return False\n\nprint(has_pair_sum([2, 7, 11, 15], 9))  # True`
      },
      {
        label: "Java",
        language: "Java",
        code: `import java.util.*;\n\npublic class PairSum {\n  static boolean hasPairSum(int[] nums, int target) {\n    Set<Integer> seen = new HashSet<>();\n    for (int x : nums) {\n      int need = target - x;\n      if (seen.contains(need)) return true;\n      seen.add(x);\n    }\n    return false;\n  }\n\n  public static void main(String[] args) {\n    System.out.println(hasPairSum(new int[]{2, 7, 11, 15}, 9));\n  }\n}`
      },
      {
        label: "C#",
        language: "C#",
        code: `using System;\nusing System.Collections.Generic;\n\nclass PairSum {\n  static bool HasPairSum(int[] nums, int target) {\n    var seen = new HashSet<int>();\n    foreach (var x in nums) {\n      var need = target - x;\n      if (seen.Contains(need)) return true;\n      seen.Add(x);\n    }\n    return false;\n  }\n\n  static void Main() {\n    Console.WriteLine(HasPairSum(new[] { 2, 7, 11, 15 }, 9));\n  }\n}`
      }
    ],
    solutionNotes: [
      "The set answers “have we seen this needed value yet?” in near-constant time.",
      "This turns the naive O(n^2) double-loop into an O(n) scan (on average)."
    ]
  },
  {
    id: "arrays-sliding-window",
    lessonSlug: "arrays",
    title: "Max sum of length-k window",
    difficulty: "Intermediate",
    prompt:
      "Given an array and an integer k, return the maximum sum of any contiguous subarray of length k.",
    sampleInput: "nums = [2, 1, 5, 1, 3, 2], k = 3",
    sampleOutput: "9",
    hints: ["Compute the first window sum.", "Slide: subtract left, add right."],
    solution:
      "Use a sliding window: keep a running sum of the current k items, then slide one step at a time.",
    solutionTabs: [
      {
        label: "Python",
        language: "Python",
        code: `def max_sum_k(nums, k):\n    window = sum(nums[:k])\n    best = window\n    for i in range(k, len(nums)):\n        window += nums[i] - nums[i - k]\n        best = max(best, window)\n    return best\n\nprint(max_sum_k([2, 1, 5, 1, 3, 2], 3))  # 9`
      }
    ],
    solutionNotes: ["This is the array pattern behind rolling averages and “last N events” analytics."]
  },
  {
    id: "hash-tables-frequency",
    lessonSlug: "hash-tables",
    title: "Count frequencies",
    difficulty: "Beginner",
    prompt: "Given a list of strings, produce a map from string to count.",
    sampleInput: 'items = ["arrays", "graphs", "arrays"]',
    sampleOutput: "{ arrays: 2, graphs: 1 }",
    hints: ["Use a map/dictionary.", "Update counts as you scan once."],
    solution:
      "Use a Dictionary/Map: scan once and increment the count for each key. This is the most common hash-table workflow.",
    solutionTabs: [
      {
        label: "Python",
        language: "Python",
        code: `from collections import defaultdict\n\ndef count(items):\n    freq = defaultdict(int)\n    for x in items:\n        freq[x] += 1\n    return dict(freq)\n\nprint(count([\"arrays\", \"graphs\", \"arrays\"]))`
      },
      {
        label: "Java",
        language: "Java",
        code: `import java.util.*;\n\npublic class Frequency {\n  static Map<String, Integer> count(List<String> items) {\n    Map<String, Integer> freq = new HashMap<>();\n    for (String x : items) {\n      freq.put(x, freq.getOrDefault(x, 0) + 1);\n    }\n    return freq;\n  }\n}`
      },
      {
        label: "C#",
        language: "C#",
        code: `using System.Collections.Generic;\n\nstatic Dictionary<string, int> Count(IEnumerable<string> items) {\n  var freq = new Dictionary<string, int>();\n  foreach (var x in items) {\n    freq[x] = freq.TryGetValue(x, out var n) ? n + 1 : 1;\n  }\n  return freq;\n}`
      }
    ]
  },
  {
    id: "hash-tables-lru-core",
    lessonSlug: "hash-tables",
    title: "What you need for an LRU cache",
    difficulty: "Intermediate",
    prompt:
      "Explain (and sketch) how you would implement an LRU cache with O(1) get and put.",
    hints: [
      "You need fast lookup by key.",
      "You also need fast “move-to-front” when an item is used."
    ],
    solution:
      "Use a hash map for key -> node lookup, plus a doubly-linked list to maintain recency order. On access, move the node to the front; on capacity, evict from the tail."
  },
  {
    id: "binary-search-first-true",
    lessonSlug: "binary-search",
    title: "First passing threshold",
    difficulty: "Intermediate",
    prompt:
      "Given a sorted array and a threshold, return the index of the first element >= threshold, or -1 if none.",
    sampleInput: "values = [10, 20, 30, 40], threshold = 25",
    sampleOutput: "2",
    hints: ["This is a boundary search.", "When a value passes, keep searching left."],
    solution:
      "Binary search with an answer variable: if mid >= threshold, store answer = mid and move right = mid - 1; else move left = mid + 1."
  },
  {
    id: "binary-search-first-bad-build",
    lessonSlug: "binary-search",
    title: "First bad build",
    difficulty: "Intermediate",
    prompt:
      "A CI system has builds numbered 1..N and a boolean function isBad(build). All builds after the first bad one are bad. Find the first bad build using as few checks as possible.",
    hints: ["This is boundary search again.", "When mid is bad, keep searching left."],
    solution:
      "Boundary binary search: shrink to the first bad by moving right = mid when bad, else left = mid + 1."
  },
  {
    id: "graphs-reachability",
    lessonSlug: "graphs",
    title: "Reachability check",
    difficulty: "Intermediate",
    prompt:
      "Given an adjacency list graph and two nodes, return true if you can reach target from start.",
    sampleInput: 'graph = { A: ["B"], B: ["C"], C: [] }, start=A, target=C',
    sampleOutput: "true",
    hints: ["Use DFS or BFS.", "Track visited nodes to avoid loops."],
    solution:
      "Use a stack (DFS) or queue (BFS). Pop a node, if it's the target return true. Add neighbors that you haven't visited yet."
  },
  {
    id: "queues-rate-limiter",
    lessonSlug: "queues",
    title: "Queue-shaped rate limiter",
    difficulty: "Intermediate",
    prompt:
      "Design a simple rate limiter that allows at most 3 requests per 10 seconds. What data do you store and how do you update it per request?",
    hints: ["Store timestamps in a queue.", "Remove timestamps that are older than the window."],
    solution:
      "Maintain a queue of request timestamps. On a new request, pop from the front while timestamps are too old; if queue length < limit, allow and push timestamp, else reject."
  },
  {
    id: "stacks-undo-redo",
    lessonSlug: "stacks",
    title: "Undo/redo history",
    difficulty: "Beginner",
    prompt:
      "A text editor needs undo and redo. Which structures do you use, and what happens when you type after undoing?",
    hints: ["Use two stacks: undo and redo.", "Typing after undo clears the redo stack."],
    solution:
      "Use an undo stack and a redo stack. Each edit pushes an action on undo. Undo pops from undo and pushes to redo. New edits after undo clear redo, because the timeline forked."
  },
  {
    id: "trees-validate-bst",
    lessonSlug: "trees",
    title: "Validate a BST",
    difficulty: "Intermediate",
    prompt:
      "Given a binary tree, determine whether it is a valid binary search tree (BST).",
    hints: ["Don’t only compare to the parent.", "Carry min/max constraints down the recursion."],
    solution:
      "Validate with bounds: every node must be within (min, max). Recurse left with max = node.val, right with min = node.val."
  },
  {
    id: "sorting-stability-ui",
    lessonSlug: "sorting-basics",
    title: "Stable vs unstable sort in a product UI",
    difficulty: "Beginner",
    prompt:
      "A dashboard sorts users by score. If two users have the same score, the UI should keep their original order. What property do you need from the sort and why?",
    hints: ["Think about ties.", "This property is called stability."],
    solution:
      "You need a stable sort. Stability preserves the relative order of items with equal keys, which prevents surprising reordering in the UI when values tie."
  },
  {
    id: "recursion-depth-risk",
    lessonSlug: "recursion",
    title: "Recursion depth risk",
    difficulty: "Intermediate",
    prompt:
      "Explain why deep recursion can crash a program. When should you switch to an explicit stack (iterative) solution?",
    hints: ["Call stack has limited size.", "Each recursive call adds a frame."],
    solution:
      "Deep recursion uses many stack frames and can overflow the call stack. Switch to iteration with an explicit stack/queue when depth can be large or untrusted input can force worst-case depth."
  },
  {
    id: "dp-coin-change",
    lessonSlug: "dynamic-programming-intro",
    title: "Coin change (minimum coins)",
    difficulty: "Intermediate",
    prompt:
      "Given coin denominations and an amount, return the minimum number of coins needed (or -1 if impossible).",
    hints: ["Define dp[a] = min coins to make amount a.", "Build from 0 up to amount."],
    solution:
      "Bottom-up DP: dp[0] = 0. For each amount, try each coin and relax dp[a] = min(dp[a], dp[a-coin] + 1)."
  },
  {
    id: "ai-decision-tree-split",
    lessonSlug: "decision-trees-in-ai",
    title: "Choose a split feature",
    difficulty: "Beginner",
    prompt:
      "You’re building a simple decision tree for email spam. Which features might you split on first, and why should the split reduce uncertainty?",
    hints: ["A split should separate classes.", "Think 'reduces impurity'."],
    solution:
      "Pick features that separate spam vs not-spam early (e.g., 'has many links', 'sender reputation', 'contains certain tokens'). A good split reduces class mixing, which reduces impurity/entropy."
  },
  {
    id: "game-pathfinding-weighted",
    lessonSlug: "pathfinding-in-games",
    title: "Weighted tiles and A*",
    difficulty: "Intermediate",
    prompt:
      "Your game map has tiles with different movement costs (road=1, forest=3, swamp=7). Why does BFS stop working, and what algorithm should you use instead?",
    hints: ["BFS assumes equal edge costs.", "You need a priority queue."],
    solution:
      "BFS finds shortest path in steps, not total cost. For weighted costs, use Dijkstra (no heuristic) or A* (with an admissible heuristic) to minimize total movement cost."
  }
];

export function exercisesForLesson(lessonSlug: string) {
  return exercises.filter((exercise) => exercise.lessonSlug === lessonSlug);
}
