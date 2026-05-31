export type LanguageExample = {
  language: "Python" | "Java" | "C#";
  title: string;
  scenario: string;
  code: string;
  explanation: string[];
};

export type QuizQuestion = {
  question: string;
  answer: string;
  explanation: string;
};

export const lessonEnhancements: Record<
  string,
  {
    languageExamples?: LanguageExample[];
    quizQuestions?: QuizQuestion[];
    studyNotes?: string[];
  }
> = {
  arrays: {
    studyNotes: [
      "Arrays are a great default when order and indexed reads matter more than middle edits.",
      "When a problem shifts from positions to identities, it often signals a move toward maps or hash tables."
    ],
    languageExamples: [
      {
        language: "Python",
        title: "Python example: study trend list",
        scenario: "Store daily study minutes in order so a dashboard can summarize progress.",
        code: `study_trend = [35, 42, 28, 51]\nlatest = study_trend[-1]\ntotal = sum(study_trend)\n\nstudy_trend.insert(1, 39)\nprint(latest, total, study_trend)`,
        explanation: [
          "Python lists behave like dynamic arrays in most beginner-level uses.",
          "Reading the latest value is easy, but inserting near the front shifts later items."
        ]
      },
      {
        language: "Java",
        title: "Java example: chart points",
        scenario: "Track ordered chart values for a simple analytics widget.",
        code: `import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.List;\n\nList<Integer> points = new ArrayList<>(Arrays.asList(35, 42, 28, 51));\nint latest = points.get(points.size() - 1);\npoints.add(39);\n\nSystem.out.println(latest);\nSystem.out.println(points);`,
        explanation: [
          "ArrayList is a practical Java structure for ordered dynamic collections.",
          "Indexed access is direct, which is why it works well for chart-like data."
        ]
      },
      {
        language: "C#",
        title: "C# example: lesson scores",
        scenario: "Keep ordered assessment scores for a learner profile.",
        code: `using System;\nusing System.Collections.Generic;\n\nvar scores = new List<int> { 14, 21, 32, 18 };\nvar topScore = scores[2];\nscores.Insert(1, 19);\n\nConsole.WriteLine(topScore);\nConsole.WriteLine(string.Join(\", \", scores));`,
        explanation: [
          "List<T> gives you array-style indexing with flexible growth.",
          "Insert is convenient, but it may shift later items to make room."
        ]
      }
    ],
    quizQuestions: [
      {
        question: "Why is reading by index usually the main strength of arrays?",
        answer: "Because the position can be translated directly into a storage location.",
        explanation: "Arrays are strong when the system can jump to a value by known position instead of scanning item by item."
      },
      {
        question: "What operation often becomes expensive in arrays?",
        answer: "Inserting or removing in the middle.",
        explanation: "Middle updates may force later values to shift, which is why arrays are not ideal for constant reordering."
      }
    ]
  },
  stacks: {
    studyNotes: [
      "Stacks are easiest to spot when the most recent thing should be handled first.",
      "Undo, parsing, and backtracking are some of the most reliable stack-shaped patterns."
    ],
    languageExamples: [
      {
        language: "Python",
        title: "Python example: undo stack",
        scenario: "Track recent editor actions so the latest one can be undone first.",
        code: `undo_stack = []\nundo_stack.append(\"typed title\")\nundo_stack.append(\"added subtitle\")\nundo_stack.append(\"changed color\")\n\nlast_action = undo_stack.pop()\nprint(last_action, undo_stack)`,
        explanation: [
          "Appending and popping from the end creates natural stack behavior in Python.",
          "The latest action comes out first, which matches undo expectations."
        ]
      },
      {
        language: "Java",
        title: "Java example: bracket stack",
        scenario: "Push opening brackets and pop them when matching closers appear.",
        code: `import java.util.Stack;\n\nStack<Character> stack = new Stack<>();\nstack.push('(');\nstack.push('[');\nchar latest = stack.pop();\n\nSystem.out.println(latest);\nSystem.out.println(stack);`,
        explanation: [
          "The stack keeps the most recent unmatched symbol on top.",
          "That last-in, first-out pattern is why parsing problems often use stacks."
        ]
      },
      {
        language: "C#",
        title: "C# example: navigation history",
        scenario: "Store recent page visits so a back action can return to the latest page first.",
        code: `using System;\nusing System.Collections.Generic;\n\nvar history = new Stack<string>();\nhistory.Push(\"/home\");\nhistory.Push(\"/topics\");\nhistory.Push(\"/lessons/arrays\");\n\nvar previousPage = history.Pop();\nConsole.WriteLine(previousPage);`,
        explanation: [
          "Stack<T> expresses history rollback clearly.",
          "The newest visit is always the one removed first."
        ]
      }
    ],
    quizQuestions: [
      {
        question: "What rule defines a stack?",
        answer: "Last in, first out.",
        explanation: "The newest item added is the first item removed, which matches undo and nested parsing behavior."
      },
      {
        question: "Why are stacks useful for bracket matching?",
        answer: "Because the most recent unmatched opener must be checked first.",
        explanation: "Nested structures naturally require the latest open item to close before earlier ones."
      }
    ]
  },
  queues: {
    studyNotes: [
      "Queues are about fairness and predictable flow.",
      "When urgency should override arrival order, the design often evolves into a priority queue."
    ],
    languageExamples: [
      {
        language: "Python",
        title: "Python example: support queue",
        scenario: "Handle support tickets in the order they arrive.",
        code: `from collections import deque\n\ntickets = deque([\"ticket-101\", \"ticket-102\"])\ntickets.append(\"ticket-103\")\nnext_ticket = tickets.popleft()\n\nprint(next_ticket, list(tickets))`,
        explanation: [
          "deque is a better queue fit than a plain list when front removals matter.",
          "The oldest ticket leaves first, preserving fairness."
        ]
      },
      {
        language: "Java",
        title: "Java example: request pipeline",
        scenario: "Push new requests to the back and process from the front.",
        code: `import java.util.LinkedList;\nimport java.util.Queue;\n\nQueue<String> requests = new LinkedList<>();\nrequests.offer(\"request-1\");\nrequests.offer(\"request-2\");\nrequests.offer(\"request-3\");\n\nString next = requests.poll();\nSystem.out.println(next);`,
        explanation: [
          "Queue makes the intent explicit in Java.",
          "offer and poll map cleanly to enqueue and dequeue behavior."
        ]
      },
      {
        language: "C#",
        title: "C# example: print jobs",
        scenario: "Model printer jobs waiting in line for processing.",
        code: `using System;\nusing System.Collections.Generic;\n\nvar printJobs = new Queue<string>();\nprintJobs.Enqueue(\"report.pdf\");\nprintJobs.Enqueue(\"slides.pptx\");\n\nvar job = printJobs.Dequeue();\nConsole.WriteLine(job);`,
        explanation: [
          "Queue<T> fits any system where arrival order should stay intact.",
          "The oldest job is processed before newer ones."
        ]
      }
    ],
    quizQuestions: [
      {
        question: "What rule defines a queue?",
        answer: "First in, first out.",
        explanation: "The oldest waiting item is handled first, which makes queues feel fair."
      },
      {
        question: "When is a plain queue not enough?",
        answer: "When urgent work should move ahead of normal arrival order.",
        explanation: "That is often the point where a system introduces priorities instead of strict FIFO behavior."
      }
    ]
  },
  "binary-search": {
    studyNotes: [
      "Binary search is really a lesson about using structure to eliminate impossible options.",
      "Threshold and boundary searches are often more realistic than exact-match searches."
    ],
    languageExamples: [
      {
        language: "Python",
        title: "Python example: exact match",
        scenario: "Find a target in a sorted score list.",
        code: `def binary_search(values, target):\n    left, right = 0, len(values) - 1\n\n    while left <= right:\n        middle = (left + right) // 2\n        if values[middle] == target:\n            return middle\n        if values[middle] < target:\n            left = middle + 1\n        else:\n            right = middle - 1\n\n    return -1`,
        explanation: [
          "The middle value tells the algorithm which half can be ignored.",
          "This only works because the values are already sorted."
        ]
      },
      {
        language: "Java",
        title: "Java example: threshold search",
        scenario: "Find the first sorted score that meets a badge threshold.",
        code: `public static int firstAtOrAbove(int[] values, int target) {\n    int left = 0;\n    int right = values.length - 1;\n    int answer = -1;\n\n    while (left <= right) {\n        int middle = (left + right) / 2;\n        if (values[middle] >= target) {\n            answer = middle;\n            right = middle - 1;\n        } else {\n            left = middle + 1;\n        }\n    }\n\n    return answer;\n}`,
        explanation: [
          "This version searches for a boundary, not only an exact match.",
          "That makes it closer to real product logic like thresholds and tiers."
        ]
      },
      {
        language: "C#",
        title: "C# example: version lookup",
        scenario: "Locate a target version inside sorted deployment data.",
        code: `static int BinarySearch(int[] versions, int target)\n{\n    int left = 0;\n    int right = versions.Length - 1;\n\n    while (left <= right)\n    {\n        int middle = (left + right) / 2;\n        if (versions[middle] == target) return middle;\n        if (versions[middle] < target) left = middle + 1;\n        else right = middle - 1;\n    }\n\n    return -1;\n}`,
        explanation: [
          "The loop keeps cutting the possible range down aggressively.",
          "C# makes the left/right boundary pattern very readable here."
        ]
      }
    ],
    quizQuestions: [
      {
        question: "What condition must be true before binary search is valid?",
        answer: "The data must be sorted.",
        explanation: "Without sorted order, the algorithm cannot safely discard half of the remaining values."
      },
      {
        question: "What is the deeper idea behind binary search?",
        answer: "Use structure to remove impossible options quickly.",
        explanation: "The code matters, but the real lesson is intelligent search-space reduction."
      }
    ]
  },
  "hash-tables": {
    studyNotes: [
      "Hash tables are about identity-based access, not position-based access.",
      "Key design is part of the lesson, because a bad key can make the system harder to reason about."
    ],
    languageExamples: [
      {
        language: "Python",
        title: "Python example: progress lookup",
        scenario: "Store lesson progress by a combined user-and-lesson key.",
        code: `progress = {}\nkey = \"user-12:arrays\"\nprogress[key] = {\"percent\": 60, \"updated_at\": \"2026-05-13\"}\n\nprint(progress.get(key))`,
        explanation: [
          "A Python dict is the most common hash-table style structure beginners use.",
          "The key design matters because the structure is centered around identity."
        ]
      },
      {
        language: "Java",
        title: "Java example: feature flags",
        scenario: "Map feature names to enabled states inside an application.",
        code: `import java.util.HashMap;\nimport java.util.Map;\n\nMap<String, Boolean> flags = new HashMap<>();\nflags.put(\"new-dashboard\", true);\nflags.put(\"beta-search\", false);\n\nSystem.out.println(flags.get(\"new-dashboard\"));`,
        explanation: [
          "HashMap gives quick key-based access to feature configuration.",
          "This is a realistic use because flags are looked up by name, not by position."
        ]
      },
      {
        language: "C#",
        title: "C# example: frequency counting",
        scenario: "Count how often lesson topics appear in a recommendation list.",
        code: `using System;\nusing System.Collections.Generic;\n\nvar counts = new Dictionary<string, int>();\nvar topics = new[] { \"arrays\", \"graphs\", \"arrays\" };\n\nforeach (var topic in topics)\n{\n    counts[topic] = counts.GetValueOrDefault(topic, 0) + 1;\n}\n\nConsole.WriteLine(counts[\"arrays\"]);`,
        explanation: [
          "Dictionary<TKey, TValue> is a natural fit for counters and maps.",
          "Updating by key repeatedly is one of the strongest hash-table patterns."
        ]
      }
    ],
    quizQuestions: [
      {
        question: "When are hash tables usually a better fit than arrays?",
        answer: "When fast lookup by key matters more than ordered position.",
        explanation: "Hash tables are built around identity, which makes them useful for maps, caches, and counters."
      },
      {
        question: "What is one important limitation of hash tables?",
        answer: "They are not naturally ordered.",
        explanation: "If sorted traversal or ranking matters, another structure or extra processing may be needed."
      }
    ]
  },
  "sorting-basics": {
    studyNotes: [
      "Sorting is not only about algorithm names; it is about creating structure that later features can use.",
      "A product often becomes better when the sort order matches user intent."
    ],
    languageExamples: [
      {
        language: "Python",
        title: "Python example: sorting lesson durations",
        scenario: "Sort lesson durations so the shortest lessons appear first.",
        code: `durations = [18, 7, 25, 12]\nascending = sorted(durations)\ndescending = sorted(durations, reverse=True)\n\nprint(ascending, descending)`,
        explanation: [
          "Python makes sorting very approachable with sorted and reverse options.",
          "This kind of product-facing sort appears often in lesson lists, dashboards, and rankings."
        ]
      },
      {
        language: "Java",
        title: "Java example: leaderboard sorting",
        scenario: "Sort scores from highest to lowest for a leaderboard view.",
        code: `import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.Collections;\nimport java.util.List;\n\nList<Integer> scores = new ArrayList<>(Arrays.asList(42, 17, 88, 23));\nscores.sort(Collections.reverseOrder());\nSystem.out.println(scores);`,
        explanation: [
          "The sort order changes the meaning of the interface, not just the code output.",
          "Descending order is a practical default for score-based ranking."
        ]
      },
      {
        language: "C#",
        title: "C# example: sorting products by price",
        scenario: "Order products from cheapest to most expensive.",
        code: `using System;\nusing System.Collections.Generic;\n\nvar prices = new List<int> { 42, 17, 88, 23 };\nprices.Sort();\nConsole.WriteLine(string.Join(\", \", prices));`,
        explanation: [
          "Sorting changes how information is interpreted and compared by the user.",
          "The same structure can tell different stories depending on the chosen sort field."
        ]
      }
    ],
    quizQuestions: [
      {
        question: "Why is sorting valuable even before you study advanced sorting algorithms?",
        answer: "Because ordered data is easier to search, compare, and present clearly.",
        explanation: "The practical value of sorting comes from what ordered data enables later."
      },
      {
        question: "What product question matters as much as 'Should this be sorted'?",
        answer: "Sorted by what?",
        explanation: "Different sort fields create different user experiences and product meaning."
      }
    ]
  },
  trees: {
    studyNotes: [
      "Trees are a great way to reason about nested structures before you move to more flexible graph thinking.",
      "Traversal order matters because different questions require different ways of visiting the hierarchy."
    ],
    languageExamples: [
      {
        language: "Python",
        title: "Python example: nested navigation data",
        scenario: "Model a documentation tree with sections and children.",
        code: `docs_tree = {\n    \"label\": \"Docs\",\n    \"children\": [\n        {\"label\": \"Algorithms\", \"children\": [{\"label\": \"Arrays\"}]},\n        {\"label\": \"AI\", \"children\": [{\"label\": \"Decision Trees\"}]}\n    ]\n}\n\nprint(docs_tree[\"label\"])`,
        explanation: [
          "The nested dictionaries mirror the parent-child shape clearly.",
          "This style is common in APIs or content structures before stronger typing is added."
        ]
      },
      {
        language: "Java",
        title: "Java example: tree node model",
        scenario: "Represent a course tree with child sections.",
        code: `import java.util.ArrayList;\nimport java.util.List;\n\nclass TreeNode {\n    String value;\n    List<TreeNode> children = new ArrayList<>();\n\n    TreeNode(String value) {\n        this.value = value;\n    }\n}`,
        explanation: [
          "Each node stores its own children, which preserves hierarchy directly.",
          "This is the core idea behind many tree-based domain models."
        ]
      },
      {
        language: "C#",
        title: "C# example: recursive tree printing",
        scenario: "Print a nested tree structure using recursion.",
        code: `using System;\nusing System.Collections.Generic;\n\nrecord Node(string Label, List<Node> Children);\n\nvoid PrintTree(Node node, int depth = 0)\n{\n    Console.WriteLine(new string(' ', depth * 2) + \"- \" + node.Label);\n    foreach (var child in node.Children)\n    {\n        PrintTree(child, depth + 1);\n    }\n}`,
        explanation: [
          "Trees and recursion often work together because each child subtree has the same shape.",
          "Indented output makes the hierarchy visible immediately."
        ]
      }
    ],
    quizQuestions: [
      {
        question: "What kind of relationship usually suggests a tree structure?",
        answer: "A parent-child or contains relationship.",
        explanation: "Trees are strongest when data branches from a root into nested children."
      },
      {
        question: "Why does traversal order matter in trees?",
        answer: "Because different orders answer different questions about the hierarchy.",
        explanation: "Overview-style exploration and deep branch exploration are not the same task."
      }
    ]
  },
  graphs: {
    studyNotes: [
      "Graphs become easier when you define nodes, edges, and the exact question you want to answer.",
      "Visited tracking is one of the most important practical habits in cyclic graph traversal."
    ],
    languageExamples: [
      {
        language: "Python",
        title: "Python example: neighbor graph",
        scenario: "Represent a small social connection graph.",
        code: `graph = {\n    \"userA\": [\"userB\", \"userC\"],\n    \"userB\": [\"userD\"],\n    \"userC\": [\"userD\", \"userE\"],\n    \"userD\": [],\n    \"userE\": []\n}\n\nprint(graph[\"userA\"])`,
        explanation: [
          "An adjacency-list structure is one of the clearest graph representations.",
          "Each node points to the neighbors it can reach directly."
        ]
      },
      {
        language: "Java",
        title: "Java example: reachability search",
        scenario: "Traverse a graph to see whether one node can reach another.",
        code: `import java.util.*;\n\nMap<String, List<String>> graph = new HashMap<>();\nSet<String> visited = new HashSet<>();\nDeque<String> stack = new ArrayDeque<>();`,
        explanation: [
          "The important idea is that graph traversal often needs a work structure plus visited tracking.",
          "Java collections make that pattern explicit and scalable."
        ]
      },
      {
        language: "C#",
        title: "C# example: route connections",
        scenario: "Store map connections between locations.",
        code: `using System.Collections.Generic;\n\nvar graph = new Dictionary<string, List<string>>\n{\n    [\"Home\"] = new() { \"Algorithms\", \"AI\" },\n    [\"Algorithms\"] = new() { \"Graphs\", \"Trees\" },\n    [\"AI\"] = new() { \"Decision Trees\" }\n};`,
        explanation: [
          "The dictionary keys are nodes and the lists are outgoing edges.",
          "This is a practical way to represent routing or navigation relationships."
        ]
      }
    ],
    quizQuestions: [
      {
        question: "What is the core idea a graph represents?",
        answer: "Relationships or connections between nodes.",
        explanation: "Graphs matter when the structure of connection is the real problem."
      },
      {
        question: "Why is a visited set often necessary in graph traversal?",
        answer: "To avoid repeating work or looping forever in cyclic graphs.",
        explanation: "Real graphs often contain cycles, so traversal needs memory of what it already explored."
      }
    ]
  },
  recursion: {
    studyNotes: [
      "Recursion is often easiest when the data shape itself is recursive, like folders or trees.",
      "If the base case is unclear, the whole recursive solution will feel unstable."
    ],
    languageExamples: [
      {
        language: "Python",
        title: "Python example: recursive file count",
        scenario: "Count nested files by reusing the same function on subfolders.",
        code: `def count_files(folder):\n    total = len(folder[\"files\"])\n    for subfolder in folder[\"subfolders\"]:\n        total += count_files(subfolder)\n    return total`,
        explanation: [
          "Each subfolder is just a smaller version of the same problem.",
          "That self-similar shape is why recursion fits naturally."
        ]
      },
      {
        language: "Java",
        title: "Java example: recursive depth",
        scenario: "Compute the depth of a tree structure.",
        code: `int depth(Node node) {\n    if (node == null) return 0;\n    int best = 0;\n    for (Node child : node.children) {\n        best = Math.max(best, depth(child));\n    }\n    return best + 1;\n}`,
        explanation: [
          "The method trusts smaller recursive calls to solve smaller subtree problems.",
          "This is a classic recursive tree pattern in Java."
        ]
      },
      {
        language: "C#",
        title: "C# example: countdown",
        scenario: "Show the recursive shape with a tiny shrinking problem.",
        code: `void CountDown(int value)\n{\n    if (value == 0)\n    {\n        Console.WriteLine(\"done\");\n        return;\n    }\n\n    Console.WriteLine(value);\n    CountDown(value - 1);\n}`,
        explanation: [
          "The base case stops the recursion safely.",
          "Each call makes progress by moving closer to zero."
        ]
      }
    ],
    quizQuestions: [
      {
        question: "What are the two first things to check in recursion?",
        answer: "The base case and the shrinking step.",
        explanation: "Without a stopping rule and clear progress toward it, recursion breaks down."
      },
      {
        question: "Why does recursion fit trees so naturally?",
        answer: "Because each subtree has the same shape as the larger tree.",
        explanation: "The problem repeats itself in smaller versions, which is exactly what recursion needs."
      }
    ]
  },
  "dynamic-programming-intro": {
    studyNotes: [
      "Dynamic programming is mostly about spotting repeated work and reusing answers.",
      "State design matters because the stored answer must be meaningful for future steps."
    ],
    languageExamples: [
      {
        language: "Python",
        title: "Python example: climb ways",
        scenario: "Reuse earlier answers to count ways to reach a target step.",
        code: `def climb_ways(steps):\n    ways = [1, 1]\n    for step in range(2, steps + 1):\n        ways.append(ways[step - 1] + ways[step - 2])\n    return ways[steps]\n\nprint(climb_ways(5))`,
        explanation: [
          "Each new answer depends on earlier stored answers instead of recalculating them.",
          "This is one of the clearest beginner dynamic programming patterns."
        ]
      },
      {
        language: "Java",
        title: "Java example: minimum cost plan",
        scenario: "Build the cheapest plan by reusing earlier cost results.",
        code: `int[] costs = new int[days + 1];\nfor (int day = 1; day <= days; day++) {\n    int oneDay = costs[day - 1] + 4;\n    int threeDay = costs[Math.max(0, day - 3)] + 9;\n    costs[day] = Math.min(oneDay, threeDay);\n}`,
        explanation: [
          "The array stores the best known answer up to each point in time.",
          "That stored state is what makes the larger problem manageable."
        ]
      },
      {
        language: "C#",
        title: "C# example: tabulation pattern",
        scenario: "Fill a table of answers from small cases to larger cases.",
        code: `int ClimbWays(int steps)\n{\n    var ways = new List<int> { 1, 1 };\n    for (var step = 2; step <= steps; step++)\n    {\n        ways.Add(ways[step - 1] + ways[step - 2]);\n    }\n    return ways[steps];\n}`,
        explanation: [
          "This bottom-up style is often called tabulation.",
          "It turns repeated recursive structure into a table-building process."
        ]
      }
    ],
    quizQuestions: [
      {
        question: "What kind of problem is a strong dynamic-programming candidate?",
        answer: "One with repeated overlapping subproblems.",
        explanation: "If the same smaller question appears again and again, reusing its answer becomes valuable."
      },
      {
        question: "What matters more than memorizing a DP template?",
        answer: "Understanding what state to store and why it repeats.",
        explanation: "The real skill is recognizing reusable structure, not copying a formula."
      }
    ]
  },
  "decision-trees-in-ai": {
    studyNotes: [
      "Decision trees are valuable because they keep reasoning visible and inspectable.",
      "They are a strong bridge topic between classic DSA and beginner AI."
    ],
    languageExamples: [
      {
        language: "Python",
        title: "Python example: rule-based routing",
        scenario: "Route a request based on goal and urgency using branching logic.",
        code: `def recommend_path(goal, confidence):\n    if goal == \"ai\":\n        return \"AI and Game Dev\"\n    if goal == \"interview\" and confidence != \"low\":\n        return \"Interview Prep\"\n    return \"DSA Fundamentals\"`,
        explanation: [
          "This is not a formal ML library example, but it shows the same decision-branch idea clearly.",
          "Structured questions narrow the output one step at a time."
        ]
      },
      {
        language: "Java",
        title: "Java example: support classification",
        scenario: "Pick a route for a request based on a small decision tree.",
        code: `String route(boolean urgent, String type) {\n    if (urgent) return \"priority\";\n    if (\"billing\".equals(type)) return \"finance\";\n    return \"general\";\n}`,
        explanation: [
          "Branch order matters because early questions shape what later logic still needs to decide.",
          "This is a readable way to express simple tree-like decision logic."
        ]
      },
      {
        language: "C#",
        title: "C# example: game AI choice",
        scenario: "Choose an enemy action based on health and distance.",
        code: `string ChooseAction(int health, int distance)\n{\n    if (health < 20) return \"Retreat\";\n    if (distance < 3) return \"Attack\";\n    return \"Advance\";\n}`,
        explanation: [
          "This shows how tree-shaped reasoning appears in gameplay logic too.",
          "The decision stays explainable because each branch is easy to inspect."
        ]
      }
    ],
    quizQuestions: [
      {
        question: "Why are decision trees good for learning AI?",
        answer: "Because their reasoning is visible and interpretable.",
        explanation: "Learners can follow each branch and understand why the final decision was reached."
      },
      {
        question: "What is one risk of decision trees?",
        answer: "They can become too deep or overly specific.",
        explanation: "Too many tiny branches can make the model brittle or hard to generalize."
      }
    ]
  },
  "pathfinding-in-games": {
    studyNotes: [
      "Pathfinding is a great topic because it turns invisible graph ideas into visible movement.",
      "The best path in a product is not always the mathematically shortest one."
    ],
    languageExamples: [
      {
        language: "Python",
        title: "Python example: breadth-first route",
        scenario: "Find a shortest route in an unweighted graph map.",
        code: `from collections import deque\n\ndef shortest_path(graph, start, goal):\n    queue = deque([(start, [start])])\n    visited = set()\n\n    while queue:\n        node, path = queue.popleft()\n        if node in visited:\n            continue\n        if node == goal:\n            return path\n        visited.add(node)\n        for neighbor in graph.get(node, []):\n            queue.append((neighbor, path + [neighbor]))`,
        explanation: [
          "The queue explores the graph in layers, which is why BFS finds the shortest path in unweighted graphs.",
          "The visible route output helps learners connect traversal to movement."
        ]
      },
      {
        language: "Java",
        title: "Java example: route expansion",
        scenario: "Track visited nodes while exploring a map graph.",
        code: `Queue<String> queue = new LinkedList<>();\nSet<String> visited = new HashSet<>();\nqueue.offer(\"Start\");\n\nwhile (!queue.isEmpty()) {\n    String current = queue.poll();\n    if (!visited.add(current)) continue;\n    // expand neighbors here\n}`,
        explanation: [
          "This pattern is a practical starting point for search in maps and route systems.",
          "Visited tracking matters just as much as the queue itself."
        ]
      },
      {
        language: "C#",
        title: "C# example: path discovery queue",
        scenario: "Use a queue to explore an unweighted game map one layer at a time.",
        code: `var queue = new Queue<string>();\nvar visited = new HashSet<string>();\nqueue.Enqueue(\"Start\");\n\nwhile (queue.Count > 0)\n{\n    var current = queue.Dequeue();\n    if (!visited.Add(current)) continue;\n    // enqueue neighbors here\n}`,
        explanation: [
          "The pattern mirrors layer-by-layer exploration clearly.",
          "This is a readable basis for beginner pathfinding logic in C#."
        ]
      }
    ],
    quizQuestions: [
      {
        question: "What does pathfinding treat a map as under the surface?",
        answer: "A graph of nodes and connections.",
        explanation: "Movement becomes graph search once positions and possible transitions are modeled explicitly."
      },
      {
        question: "Why might the shortest path not be the best path in a game?",
        answer: "Because game feel, safety, or believable movement may matter more than pure distance.",
        explanation: "Real products often optimize for experience goals as well as correctness."
      }
    ]
  }
};
