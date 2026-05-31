"use client";

import { useDeferredValue, useState } from "react";
import { LessonCard } from "@/components/lesson-card";
import type { LessonMeta } from "@/lib/lessons";

const categories = [
  "All categories",
  "DSA Fundamentals",
  "Real-World Systems",
  "Interview Prep",
  "AI and Game Dev"
] as const;

const difficulties = ["All levels", "Beginner", "Intermediate"] as const;

export function TopicsExplorer({ lessons }: { lessons: LessonMeta[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All categories");
  const [difficulty, setDifficulty] = useState<(typeof difficulties)[number]>("All levels");
  const deferredQuery = useDeferredValue(query);
  const normalizedQuery = deferredQuery.trim().toLowerCase();

  const filteredLessons = lessons.filter((lesson) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      lesson.title.toLowerCase().includes(normalizedQuery) ||
      lesson.summary.toLowerCase().includes(normalizedQuery) ||
      lesson.category.toLowerCase().includes(normalizedQuery);

    const matchesCategory = category === "All categories" || lesson.category === category;
    const matchesDifficulty = difficulty === "All levels" || lesson.difficulty === difficulty;

    return matchesQuery && matchesCategory && matchesDifficulty;
  });

  return (
    <div className="mt-12 space-y-8">
      <div className="rounded-[1.75rem] border border-teal/10 bg-white p-6 shadow-card">
        <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">Search lessons</span>
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search arrays, graphs, recursion..."
              className="mt-3 w-full rounded-2xl border border-teal/15 bg-[#f7fbfa] px-4 py-3 text-sm text-ink outline-none transition focus:border-teal/40"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">Category</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value as (typeof categories)[number])}
              className="mt-3 w-full rounded-2xl border border-teal/15 bg-[#f7fbfa] px-4 py-3 text-sm text-ink outline-none transition focus:border-teal/40"
            >
              {categories.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">Difficulty</span>
            <select
              value={difficulty}
              onChange={(event) =>
                setDifficulty(event.target.value as (typeof difficulties)[number])
              }
              className="mt-3 w-full rounded-2xl border border-teal/15 bg-[#f7fbfa] px-4 py-3 text-sm text-ink outline-none transition focus:border-teal/40"
            >
              {difficulties.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mist px-4 py-3 text-sm">
          <p className="text-slate">
            Showing <span className="font-semibold text-ink">{filteredLessons.length}</span> of{" "}
            <span className="font-semibold text-ink">{lessons.length}</span> lessons
          </p>
          {(query || category !== "All categories" || difficulty !== "All levels") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All categories");
                setDifficulty("All levels");
              }}
              className="rounded-full border border-teal/15 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink hover:border-teal/30 hover:text-teal"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {filteredLessons.length > 0 ? (
        <div className="grid gap-6 lg:grid-cols-3">
          {filteredLessons.map((lesson) => (
            <LessonCard key={lesson.slug} lesson={lesson} />
          ))}
        </div>
      ) : (
        <div className="rounded-[1.75rem] border border-dashed border-teal/20 bg-white p-10 text-center shadow-card">
          <h3 className="text-2xl font-semibold tracking-tight text-ink">No lessons match yet</h3>
          <p className="mt-3 text-sm leading-6 text-slate">
            Try a broader search or clear one of the filters to explore the full library.
          </p>
        </div>
      )}
    </div>
  );
}
