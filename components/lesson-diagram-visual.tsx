"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";

type DiagramProps = {
  slug: string;
};

type DiagramStep = {
  title: string;
  body: string;
  highlight?: string;
  accent?: "teal" | "amber";
};

function StepControls({
  steps,
  active,
  onChange
}: {
  steps: DiagramStep[];
  active: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {steps.map((step, index) => {
        const selected = index === active;
        return (
          <button
            key={step.title}
            type="button"
            onClick={() => onChange(index)}
            className={`rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
              selected
                ? "bg-ink text-white"
                : "border border-teal/20 bg-white text-ink hover:border-teal/40 hover:text-teal"
            }`}
          >
            {index + 1}
          </button>
        );
      })}
    </div>
  );
}

function DiagramFrame({
  title,
  children,
  description
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-4">
      <div className="rounded-[1.25rem] bg-white/80 p-4 shadow-sm">{children}</div>
      <div className="rounded-[1rem] bg-white/80 px-4 py-3 text-sm leading-6 text-slate">
        <p className="font-semibold text-ink">{title}</p>
        <p className="mt-1">{description}</p>
      </div>
    </div>
  );
}

function ArraysDiagram({ step }: { step: number }) {
  const data = [
    { index: "0", value: "14" },
    { index: "1", value: "21" },
    { index: "2", value: "32" },
    { index: "3", value: "18" }
  ];

  return (
    <DiagramFrame
      title={["Position", "Direct access", "Middle insert shifts"][step] ?? "Arrays"}
      description={
        [
          "The array is a row of ordered boxes.",
          "Index lookup jumps directly to the position.",
          "Middle inserts often shift later items."
        ][step] ?? ""
      }
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap gap-3">
          {data.map(({ index, value }, position) => (
            <div
              key={index}
              className={`rounded-[1.1rem] border px-4 py-3 text-center shadow-sm ${
                (step === 1 && position === 2) || (step === 2 && position >= 1)
                  ? "border-amber/40 bg-amber/10"
                  : "border-teal/10 bg-white"
              }`}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate">
                Index {index}
              </p>
              <p className="mt-2 text-2xl font-semibold text-ink">{value}</p>
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "Think: if I know the index, I know where to go."
            : step === 1
              ? "The highlighted box is the one we can jump to immediately."
              : "Everything after the insertion point shifts right."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function StackDiagram({ step }: { step: number }) {
  const items = ["typed title", "added subtitle", "changed color"];

  return (
    <DiagramFrame
      title={["Pushing history", "Undo the latest action", "Redo uses the second stack"][step] ?? "Stacks"}
      description={
        [
          "A stack grows from the top and keeps recent work on top.",
          "Undo removes the newest action first.",
          "Redo restores the most recently undone action."
        ][step] ?? ""
      }
    >
      <div className="grid gap-4">
        <div className="mx-auto flex w-48 flex-col-reverse gap-2">
          {items.map((item, index) => (
            <div
              key={item}
              className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                step === 1 && index === items.length - 1
                  ? "border-amber/40 bg-amber/10"
                  : "border-teal/10 bg-white"
              }`}
            >
              {item}
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "The newest item is always on top."
            : step === 1
              ? "Pop removes the top item, which makes undo feel natural."
              : "The redo stack stores what was undone so it can be restored in reverse order."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function QueueDiagram({ step }: { step: number }) {
  const items = ["ticket-101", "ticket-102", "ticket-103"];

  return (
    <DiagramFrame
      title={["Arrival order", "Serve from the front", "Rate limiting window"][step] ?? "Queues"}
      description={
        [
          "New work joins the back of the line.",
          "The front item leaves first.",
          "Older timestamps fall out of the active window."
        ][step] ?? ""
      }
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-teal/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
            Front
          </span>
          {items.map((item, index) => (
            <div
              key={item}
              className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                step === 1 && index === 0
                  ? "border-amber/40 bg-amber/10"
                  : "border-teal/10 bg-white"
              }`}
            >
              {item}
            </div>
          ))}
          <span className="rounded-full bg-teal/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
            Back
          </span>
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "Queue thinking is fairness thinking."
            : step === 1
              ? "The oldest item is served first."
              : "A queue of timestamps lets you drop expired requests and keep the active window clean."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function BinarySearchDiagram({ step }: { step: number }) {
  const values = [3, 7, 12, 18, 24, 31, 46];

  return (
    <DiagramFrame
      title={["Check the middle", "Discard the left half", "Boundary search"][step] ?? "Binary search"}
      description={
        [
          "Pick the middle element and compare it to the target.",
          "If the middle is too small, the left half can be ignored.",
          "For first-true searches, keep moving left when the condition passes."
        ][step] ?? ""
      }
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap gap-3">
          {values.map((value, index) => (
            <div
              key={value}
              className={`rounded-xl border px-4 py-3 text-center ${
                index === 3
                  ? "border-amber/40 bg-amber/10"
                  : step === 1 && index < 3
                    ? "border-teal/10 bg-white/60 opacity-70"
                    : "border-teal/10 bg-white"
              }`}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate">{index}</p>
              <p className="mt-2 text-xl font-semibold text-ink">{value}</p>
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "Every comparison removes part of the search space."
            : step === 1
              ? "The entire left side can be ruled out."
              : "Boundary search keeps searching even after a match so it can find the first qualifying position."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function HashTableDiagram({ step }: { step: number }) {
  const rows = [
    ["user:doga", "bucket 2"],
    ["user:ada", "bucket 5"],
    ["flag:beta", "bucket 2"]
  ];

  return (
    <DiagramFrame
      title={["Key to bucket", "Collision handling", "Fast lookup"][step] ?? "Hash tables"}
      description={
        [
          "A key is transformed into a bucket location.",
          "Different keys can share a bucket and still work.",
          "The goal is fast identity lookup."
        ][step] ?? ""
      }
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-3">
          {rows.map(([key, bucket]) => (
            <div
              key={key}
              className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm ${
                step === 1 && bucket === "bucket 2"
                  ? "bg-amber/10"
                  : "bg-white"
              }`}
            >
              <span className="font-medium text-ink">{key}</span>
              <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                {bucket}
              </span>
            </div>
          ))}
        </div>
        <div className="space-y-2 rounded-[1rem] bg-white/80 p-4">
          {["0", "1", "2", "3", "4", "5"].map((bucket) => (
            <div
              key={bucket}
              className={`rounded-lg border px-3 py-2 text-sm ${
                bucket === "2" || bucket === "5"
                  ? "border-amber/40 bg-amber/10"
                  : "border-teal/10 bg-white"
              }`}
            >
              Bucket {bucket}
            </div>
          ))}
        </div>
      </div>
    </DiagramFrame>
  );
}

function TreeDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Root and children", "Traversal order", "Hierarchy"][step] ?? "Trees"}
      description={
        [
          "A tree has a root and branching children.",
          "Traversal visits the structure in a chosen order.",
          "Hierarchy makes nested data easier to reason about."
        ][step] ?? ""
      }
    >
      <div className="grid gap-4">
        <div className="relative mx-auto flex max-w-md flex-col items-center gap-6">
          <div className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink shadow-sm">AlgoLens</div>
          <div className="grid w-full grid-cols-2 gap-8">
            <div className="rounded-xl bg-white px-4 py-3 text-center text-sm font-medium text-ink shadow-sm">
              DSA Fundamentals
            </div>
            <div className="rounded-xl bg-white px-4 py-3 text-center text-sm font-medium text-ink shadow-sm">
              AI and Game Dev
            </div>
          </div>
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "A root node branches into children."
            : step === 1
              ? "Depth-first traversal follows one branch deeply before backtracking."
              : "The structure is useful whenever one item contains smaller items."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function GraphDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Connections", "Visited set", "Shortest path"][step] ?? "Graphs"}
      description={
        [
          "Nodes and edges describe relationships.",
          "Visited tracking prevents loops.",
          "Different edge types create different search problems."
        ][step] ?? ""
      }
    >
      <div className="relative h-56 rounded-[1.25rem] bg-white/80">
        <div className="absolute left-10 top-12 h-3 w-3 rounded-full bg-teal" />
        <div className="absolute left-32 top-6 h-3 w-3 rounded-full bg-teal" />
        <div className="absolute left-40 top-32 h-3 w-3 rounded-full bg-amber" />
        <div className="absolute right-16 top-16 h-3 w-3 rounded-full bg-teal" />
        <div className="absolute right-28 bottom-10 h-3 w-3 rounded-full bg-teal" />
        <div className="absolute left-12 top-[54px] h-px w-20 bg-slate/40" />
        <div className="absolute left-[132px] top-[42px] h-24 w-px rotate-[55deg] bg-slate/40" />
        <div className="absolute left-[146px] top-[88px] h-px w-28 -rotate-[18deg] bg-slate/40" />
        <div className="absolute right-[98px] top-[92px] h-px w-16 rotate-[28deg] bg-slate/40" />
        <div className="absolute inset-x-4 bottom-4 rounded-[1rem] bg-mist px-4 py-3 text-sm leading-6 text-slate">
          {step === 0
            ? "Nodes represent things and edges represent relationships."
            : step === 1
              ? "Without a visited set, cycles can trap your traversal forever."
              : "Weighted edges change the problem from simple connectivity to path optimization."}
        </div>
      </div>
    </DiagramFrame>
  );
}

function RecursionDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Call stack", "Base case", "Unwinding"][step] ?? "Recursion"}
      description={
        [
          "Recursive calls stack up as nested frames.",
          "The base case stops the chain.",
          "Returns happen in reverse order."
        ][step] ?? ""
      }
    >
      <div className="grid gap-4">
        <div className="space-y-3">
          {["countDown(3)", "countDown(2)", "countDown(1)", "countDown(0)"].map((item, index) => (
            <div key={item} className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
                {index + 1}
              </div>
              <div
                className={`rounded-xl px-4 py-3 text-sm font-medium shadow-sm ${
                  step === 1 && index === 3 ? "bg-amber/10 text-ink" : "bg-white text-ink"
                }`}
              >
                {item}
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "Each call gets its own stack frame."
            : step === 1
              ? "The base case is the stop sign that prevents infinite recursion."
              : "When the stop point is reached, the stack unwinds one frame at a time."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function DynamicProgrammingDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["State", "Memoized values", "Build upward"][step] ?? "Dynamic programming"}
      description={
        [
          "Define what each cell means before writing transitions.",
          "Store repeated answers once and reuse them.",
          "Grow from the smallest cases to the largest."
        ][step] ?? ""
      }
    >
      <div className="grid gap-4">
        <div className="grid grid-cols-5 gap-2">
          {[
            ["0", "1"],
            ["1", "1"],
            ["2", "2"],
            ["3", "3"],
            ["4", "5"]
          ].map(([stepIndex, ways]) => (
            <div
              key={stepIndex}
              className={`rounded-xl px-3 py-3 text-center shadow-sm ${
                step === 1 && stepIndex === "2" ? "bg-amber/10" : "bg-white"
              }`}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate">
                Step {stepIndex}
              </p>
              <p className="mt-2 text-xl font-semibold text-ink">{ways}</p>
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "The state tells us what each DP entry means."
            : step === 1
              ? "Memoization prevents repeated work."
              : "Tabulation starts from base cases and builds upward."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function DecisionTreeDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Question split", "Branch outcome", "Interpretability"][step] ?? "Decision trees"}
      description={
        [
          "Each split asks a question and narrows the path.",
          "Branches lead to a clear output or action.",
          "The structure is easy to inspect and debug."
        ][step] ?? ""
      }
    >
      <div className="grid gap-4">
        <div className="mx-auto flex max-w-md flex-col items-center gap-6">
          <div className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink shadow-sm">
            Is the request urgent?
          </div>
          <div className="grid w-full grid-cols-2 gap-8">
            <div className={`rounded-xl border px-4 py-3 text-center text-sm font-medium text-ink ${step === 1 ? "border-amber/30 bg-amber/10" : "border-teal/20 bg-white"}`}>
              Yes - Escalate
            </div>
            <div className="rounded-xl border border-teal/20 bg-white px-4 py-3 text-center text-sm font-medium text-ink">
              No - Standard queue
            </div>
          </div>
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "A split reduces uncertainty."
            : step === 1
              ? "Each branch produces a concrete action."
              : "That visible branching is why decision trees are interpretable."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function PathfindingDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Grid search", "Obstacle avoidance", "Weighted movement"][step] ?? "Pathfinding"}
      description={
        [
          "The map becomes a graph of walkable nodes.",
          "Blocked cells change the search frontier.",
          "Different tile costs require better path algorithms."
        ][step] ?? ""
      }
    >
      <div className="grid gap-4">
        <div className="grid grid-cols-5 gap-2 rounded-[1rem] bg-white/80 p-3">
          {["S", ".", "#", ".", ".", ".", ".", "#", ".", ".", "#", ".", ".", ".", "G"].map((cell, index) => (
            <div
              key={`${cell}-${index}`}
              className={`flex aspect-square items-center justify-center rounded-lg text-sm font-semibold ${
                cell === "S"
                  ? "bg-teal text-white"
                  : cell === "G"
                    ? "bg-amber text-white"
                    : cell === "#"
                      ? "bg-ink text-white"
                      : step === 1 && (index === 1 || index === 6)
                        ? "bg-amber/10 text-ink"
                        : "bg-mist text-slate"
              }`}
            >
              {cell}
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "Pathfinding is graph search on a map."
            : step === 1
              ? "Obstacles change which cells remain available."
              : "When movement costs vary, BFS is no longer enough and you need weighted path search."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function FloodFillDiagram({ step }: { step: number }) {
  const grid = [
    ["S", ".", ".", "#", "."],
    [".", "#", ".", "#", "."],
    [".", ".", ".", ".", "."],
    ["#", ".", "#", ".", "."],
    [".", ".", ".", "#", "T"]
  ];

  return (
    <DiagramFrame
      title={["Start region", "Spread safely", "Stop at walls"][step] ?? "Flood fill"}
      description={[
        "Flood fill starts from one cell and expands into connected neighbors.",
        "Visited tracking prevents revisiting the same region.",
        "Walls or boundaries stop the spread."
      ][step] ?? ""}
    >
      <div className="grid gap-4">
        <div className="grid grid-cols-5 gap-2 rounded-[1rem] bg-white/80 p-3">
          {grid.flat().map((cell, index) => {
            const isStart = cell === "S";
            const isTarget = cell === "T";
            const isWall = cell === "#";
            const highlight =
              step === 1 && !isWall && !isStart && !isTarget && index % 2 === 0
                ? "bg-amber/10"
                : "bg-mist";
            return (
              <div
                key={`${cell}-${index}`}
                className={`flex aspect-square items-center justify-center rounded-lg text-sm font-semibold ${
                  isStart ? "bg-teal text-white" : isTarget ? "bg-amber text-white" : isWall ? "bg-ink text-white" : highlight
                }`}
              >
                {cell}
              </div>
            );
          })}
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "Flood fill is a region-growing search."
            : step === 1
              ? "The frontier expands to connected neighbors."
              : "The algorithm stops when it hits walls or the edge of the board."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function AStarDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Heuristic guess", "Open set", "Best route"][step] ?? "A*"}
      description={[
        "A* combines the actual cost so far with a heuristic estimate to the goal.",
        "The open set chooses the most promising next node.",
        "The result is often much faster than plain Dijkstra on maps."
      ][step] ?? ""}
    >
      <div className="grid gap-4">
        <div className="grid grid-cols-5 gap-2 rounded-[1rem] bg-white/80 p-3">
          {["S", ".", ".", ".", "G", ".", "#", ".", "#", ".", ".", ".", ".", ".", "."].map((cell, index) => (
            <div
              key={`${cell}-${index}`}
              className={`flex aspect-square items-center justify-center rounded-lg text-sm font-semibold ${
                cell === "S"
                  ? "bg-teal text-white"
                  : cell === "G"
                    ? "bg-amber text-white"
                    : cell === "#"
                      ? "bg-ink text-white"
                      : step === 1 && index % 3 === 0
                        ? "bg-amber/10 text-ink"
                        : "bg-mist text-slate"
              }`}
            >
              {cell}
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "The heuristic estimates distance to the goal."
            : step === 1
              ? "A priority queue keeps the most promising path near the front."
              : "A* is Dijkstra plus a directional estimate."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function DijkstraDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Weighted edges", "Frontier", "Shortest cost"][step] ?? "Dijkstra"}
      description={[
        "Dijkstra chooses the next node with the smallest cost so far.",
        "A priority queue keeps the frontier ordered by current distance.",
        "This finds the lowest-cost route in weighted graphs."
      ][step] ?? ""}
    >
      <div className="grid gap-4">
        <div className="grid gap-3">
          {[
            ["A", "0"],
            ["B", "4"],
            ["C", "6"],
            ["D", "9"]
          ].map(([node, cost], index) => (
            <div
              key={node}
              className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm ${
                step === 1 && index === 0 ? "bg-amber/10" : "bg-white"
              }`}
            >
              <span className="font-medium text-ink">Node {node}</span>
              <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                cost {cost}
              </span>
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "Different weights change the best route."
            : step === 1
              ? "The frontier is ordered by lowest current cost."
              : "Every improvement pushes the total route cost lower."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function MinimaxDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Max and min turns", "Pruning branches", "Best move"][step] ?? "Minimax"}
      description={[
        "Minimax alternates between the maximizing player and the minimizing opponent.",
        "Alpha-beta pruning skips branches that cannot improve the final result.",
        "The tree helps game AI evaluate future moves."
      ][step] ?? ""}
    >
      <div className="grid gap-4">
        <div className="mx-auto flex max-w-md flex-col items-center gap-4">
          <div className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink shadow-sm">Root: choose move</div>
          <div className="grid w-full grid-cols-2 gap-6">
            <div className={`rounded-xl px-4 py-3 text-center text-sm font-medium text-ink ${step === 1 ? "bg-amber/10 border border-amber/30" : "bg-white border border-teal/20"}`}>
              Max node
            </div>
            <div className="rounded-xl border border-teal/20 bg-white px-4 py-3 text-center text-sm font-medium text-ink">
              Min node
            </div>
          </div>
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "Each player assumes the opponent will play well."
            : step === 1
              ? "Bad branches can be pruned early once they cannot beat current bests."
              : "The top decision is the move that leads to the best evaluated outcome."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function SpatialHashingDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Grid buckets", "Nearby lookup", "Fast proximity"][step] ?? "Spatial hashing"}
      description={[
        "Spatial hashing groups objects into nearby cells.",
        "Instead of checking every object, you only inspect neighboring buckets.",
        "This makes large worlds much easier to handle in real time."
      ][step] ?? ""}
    >
      <div className="grid gap-4">
        <div className="grid grid-cols-4 gap-2 rounded-[1rem] bg-white/80 p-3">
          {Array.from({ length: 16 }, (_, index) => (
            <div
              key={index}
              className={`flex aspect-square items-center justify-center rounded-lg text-sm font-semibold ${
                index === 5 || index === 6 || index === 9 || index === 10
                  ? "bg-amber/10 text-ink"
                  : "bg-mist text-slate"
              }`}
            >
              {index}
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "Objects are hashed into spatial buckets."
            : step === 1
              ? "Queries only check nearby cells instead of the entire world."
              : "This is a performance tool for collisions, neighbors, and range queries."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function CollisionBroadphaseDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Bounding boxes", "Potential hits", "Narrow phase"][step] ?? "Collision broadphase"}
      description={[
        "Broadphase collision uses simple shapes to rule out impossible overlaps quickly.",
        "Only likely pairs move on to more expensive checks.",
        "The algorithm keeps physics and gameplay performant."
      ][step] ?? ""}
    >
      <div className="grid gap-4">
        <div className="relative h-56 rounded-[1rem] bg-white/80 p-3">
          <div className={`absolute left-8 top-8 h-20 w-24 rounded-2xl border-2 ${step === 1 ? "border-amber bg-amber/10" : "border-teal/30 bg-teal/10"}`} />
          <div className={`absolute left-32 top-24 h-20 w-24 rounded-2xl border-2 ${step === 1 ? "border-amber bg-amber/10" : "border-teal/30 bg-teal/10"}`} />
          <div className={`absolute right-10 bottom-12 h-16 w-20 rounded-2xl border-2 ${step === 1 ? "border-amber bg-amber/10" : "border-teal/30 bg-teal/10"}`} />
          <div className="absolute inset-x-4 bottom-4 rounded-[1rem] bg-mist px-4 py-3 text-sm leading-6 text-slate">
            {step === 0
              ? "Bounding boxes are cheap to test."
              : step === 1
                ? "Overlapping boxes are the only ones worth checking in detail."
                : "Broadphase cuts down the number of expensive collision tests."}
          </div>
        </div>
      </div>
    </DiagramFrame>
  );
}

function StateMachineDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Idle to attack", "Transitions", "Guard conditions"][step] ?? "Finite state machine"}
      description={[
        "A finite state machine (FSM) changes state based on events and conditions.",
        "Transitions define where the system can move next.",
        "Guard conditions prevent invalid transitions."
      ][step] ?? ""}
    >
      <div className="grid gap-4">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-4">
          {["Idle", "Alert", "Attack"].map((state, index) => (
            <div
              key={state}
              className={`rounded-xl border px-4 py-3 text-center text-sm font-medium text-ink ${
                step === 0 && index === 0
                  ? "border-amber/40 bg-amber/10"
                  : "border-teal/20 bg-white"
              }`}
            >
              {state}
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "FSMs are great for predictable behavior."
            : step === 1
              ? "Transitions tell the AI or gameplay logic how to move between states."
              : "Guard conditions make sure the next state is legal."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function BehaviorTreeDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Selector", "Sequence", "Leaf action"][step] ?? "Behavior trees"}
      description={[
        "Behavior trees are a structured way to make game AI decisions.",
        "A selector tries children until one succeeds.",
        "A sequence succeeds only if every step succeeds."
      ][step] ?? ""}
    >
      <div className="grid gap-4">
        <div className="mx-auto flex max-w-md flex-col items-center gap-4">
          <div className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink shadow-sm">Selector</div>
          <div className="grid w-full grid-cols-2 gap-6">
            <div className={`rounded-xl border px-4 py-3 text-center text-sm font-medium text-ink ${step === 1 ? "border-amber/30 bg-amber/10" : "border-teal/20 bg-white"}`}>
              Check health
            </div>
            <div className="rounded-xl border border-teal/20 bg-white px-4 py-3 text-center text-sm font-medium text-ink">
              Patrol
            </div>
          </div>
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "A selector chooses the first successful child."
            : step === 1
              ? "A sequence only works when all of its steps succeed."
              : "Leaf nodes are the concrete actions the NPC performs."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function TopologicalSortDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Dependencies", "Build order", "Valid ordering"][step] ?? "Topological sort"}
      description={[
        "Topological sort orders nodes in a dependency graph.",
        "A node can only appear after everything it depends on.",
        "Game systems use this for build steps, unlock trees, and asset pipelines."
      ][step] ?? ""}
    >
      <div className="grid gap-4">
        <div className="grid grid-cols-4 gap-2 rounded-[1rem] bg-white/80 p-3">
          {["Input", "Compile", "Link", "Run"].map((item, index) => (
            <div
              key={item}
              className={`rounded-lg px-3 py-3 text-center text-sm font-medium ${
                step === 1 && index < 2 ? "bg-amber/10 text-ink" : "bg-mist text-slate"
              }`}
            >
              {item}
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "Dependencies define the order."
            : step === 1
              ? "You only advance when prerequisites are ready."
              : "A valid topological ordering respects every dependency edge."}
        </p>
      </div>
    </DiagramFrame>
  );
}

function ProceduralGenerationDiagram({ step }: { step: number }) {
  return (
    <DiagramFrame
      title={["Seed", "Rules", "Generated world"][step] ?? "Procedural generation"}
      description={[
        "Procedural generation uses rules plus randomness to create content.",
        "A seed makes the output repeatable.",
        "The same idea powers maps, levels, loot, and terrain."
      ][step] ?? ""}
    >
      <div className="grid gap-4">
        <div className="grid grid-cols-5 gap-2 rounded-[1rem] bg-white/80 p-3">
          {["W", "W", "G", "S", "G", ".", "G", "G", "W", ".", ".", "G", ".", "W", "G"].map((cell, index) => (
            <div
              key={`${cell}-${index}`}
              className={`flex aspect-square items-center justify-center rounded-lg text-sm font-semibold ${
                cell === "W"
                  ? "bg-teal text-white"
                  : cell === "S"
                    ? "bg-amber text-white"
                    : cell === "G"
                      ? "bg-amber/10 text-ink"
                      : "bg-mist text-slate"
              }`}
            >
              {cell}
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate">
          {step === 0
            ? "A seed starts the process."
            : step === 1
              ? "Rules decide how the map grows."
              : "The result is a repeatable generated world."}
        </p>
      </div>
    </DiagramFrame>
  );
}

export function LessonDiagramVisual({ slug }: DiagramProps) {
  const [step, setStep] = useState(0);

  const diagram = useMemo(() => {
    switch (slug) {
      case "arrays":
        return <ArraysDiagram step={step % 3} />;
      case "stacks":
        return <StackDiagram step={step % 3} />;
      case "queues":
        return <QueueDiagram step={step % 3} />;
      case "binary-search":
        return <BinarySearchDiagram step={step % 3} />;
      case "hash-tables":
        return <HashTableDiagram step={step % 3} />;
      case "sorting-basics":
        return <BinarySearchDiagram step={step % 3} />;
      case "trees":
        return <TreeDiagram step={step % 3} />;
      case "graphs":
        return <GraphDiagram step={step % 3} />;
      case "recursion":
        return <RecursionDiagram step={step % 3} />;
      case "dynamic-programming-intro":
        return <DynamicProgrammingDiagram step={step % 3} />;
      case "decision-trees-in-ai":
        return <DecisionTreeDiagram step={step % 3} />;
      case "pathfinding-in-games":
        return <PathfindingDiagram step={step % 3} />;
      case "flood-fill":
        return <FloodFillDiagram step={step % 3} />;
      case "a-star-pathfinding":
        return <AStarDiagram step={step % 3} />;
      case "dijkstra-shortest-path":
        return <DijkstraDiagram step={step % 3} />;
      case "minimax-and-alpha-beta":
        return <MinimaxDiagram step={step % 3} />;
      case "spatial-hashing":
        return <SpatialHashingDiagram step={step % 3} />;
      case "collision-broadphase":
        return <CollisionBroadphaseDiagram step={step % 3} />;
      case "finite-state-machines":
        return <StateMachineDiagram step={step % 3} />;
      case "behavior-trees":
        return <BehaviorTreeDiagram step={step % 3} />;
      case "topological-sort":
        return <TopologicalSortDiagram step={step % 3} />;
      case "procedural-generation":
        return <ProceduralGenerationDiagram step={step % 3} />;
      default:
        return null;
    }
  }, [slug, step]);

  if (!diagram) return null;

  return (
    <div>
      {diagram}
      <StepControls
        steps={[
          { title: "1", body: "Step 1" },
          { title: "2", body: "Step 2" },
          { title: "3", body: "Step 3" }
        ]}
        active={step}
        onChange={setStep}
      />
    </div>
  );
}
