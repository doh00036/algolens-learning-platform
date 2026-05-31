"use client";

import { useDeferredValue, useMemo, useState } from "react";
import type { Exercise, ExerciseDifficulty } from "@/data/exercises";
import { ExerciseCard } from "@/components/exercise-card";

type LessonIndexEntry = { slug: string; title: string };

function normalize(value: string) {
  return value.trim().toLowerCase();
}

const difficultyOptions = ["All", "Beginner", "Intermediate"] as const;

export function PracticeExplorer({
  exercises,
  lessons
}: {
  exercises: Exercise[];
  lessons: LessonIndexEntry[];
}) {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<ExerciseDifficulty | "All">("All");
  const deferredQuery = useDeferredValue(query);

  const lessonTitleBySlug = useMemo(() => {
    return new Map(lessons.map((lesson) => [lesson.slug, lesson.title]));
  }, [lessons]);

  const filtered = useMemo(() => {
    const q = normalize(deferredQuery);
    return exercises.filter((exercise) => {
      if (difficulty !== "All" && exercise.difficulty !== difficulty) return false;
      if (q.length === 0) return true;
      const haystack = normalize(
        `${exercise.title} ${exercise.prompt} ${exercise.lessonSlug} ${lessonTitleBySlug.get(exercise.lessonSlug) ?? ""}`
      );
      return haystack.includes(q);
    });
  }, [deferredQuery, difficulty, exercises, lessonTitleBySlug]);

  const grouped = useMemo(() => {
    const map = new Map<string, Exercise[]>();
    for (const exercise of filtered) {
      const bucket = map.get(exercise.lessonSlug) ?? [];
      bucket.push(exercise);
      map.set(exercise.lessonSlug, bucket);
    }
    return Array.from(map.entries()).sort((a, b) => {
      const left = lessonTitleBySlug.get(a[0]) ?? a[0];
      const right = lessonTitleBySlug.get(b[0]) ?? b[0];
      return left.localeCompare(right);
    });
  }, [filtered, lessonTitleBySlug]);

  const quickPicks = useMemo(() => {
    return exercises.slice(0, 4);
  }, [exercises]);

  return (
    <div className="mt-12 space-y-8">
      <div className="grid gap-6 rounded-[1.75rem] border border-teal/10 bg-white p-6 shadow-card lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate">Practice search</p>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try: two sum, LRU, rate limiter, BST..."
              className="mt-3 w-full rounded-[1.25rem] border border-teal/15 bg-[#fbfdfd] px-4 py-3 text-sm text-ink placeholder:text-slate/70 outline-none focus:border-teal/35"
            />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate">Difficulty</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {difficultyOptions.map((level) => {
                const selected = difficulty === level;
                return (
                  <button
                    key={level}
                    type="button"
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                      selected
                        ? "bg-ink text-white"
                        : "border border-teal/20 bg-white text-ink hover:border-teal/40 hover:text-teal"
                    }`}
                    onClick={() => setDifficulty(level)}
                    aria-pressed={selected}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="rounded-[1.5rem] bg-mist p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate">Quick picks</p>
          <div className="mt-4 space-y-3">
            {quickPicks.map((exercise) => (
              <div key={exercise.id} className="rounded-[1.25rem] bg-white px-4 py-3">
                <p className="text-sm font-semibold text-ink">{exercise.title}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate">
                  {lessonTitleBySlug.get(exercise.lessonSlug) ?? exercise.lessonSlug} • {exercise.difficulty}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[1.5rem] bg-white/80 px-5 py-4 text-sm shadow-card">
        <p className="text-slate">
          Showing <span className="font-semibold text-ink">{filtered.length}</span> exercise
          {filtered.length === 1 ? "" : "s"}
        </p>
        {(query || difficulty !== "All") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setDifficulty("All");
            }}
            className="rounded-full border border-teal/15 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink hover:border-teal/30 hover:text-teal"
          >
            Reset filters
          </button>
        )}
      </div>

      {grouped.length > 0 ? (
        <div className="space-y-12">
          {grouped.map(([lessonSlug, items]) => (
            <section key={lessonSlug} className="space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-2xl font-semibold tracking-tight text-ink">
                  {lessonTitleBySlug.get(lessonSlug) ?? lessonSlug}
                </h2>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">
                  {items.length} exercise{items.length === 1 ? "" : "s"}
                </p>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                {items.map((exercise) => (
                  <ExerciseCard key={exercise.id} exercise={exercise} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="rounded-[1.75rem] border border-dashed border-teal/20 bg-white p-10 text-center shadow-card">
          <h3 className="text-2xl font-semibold tracking-tight text-ink">No exercises match yet</h3>
          <p className="mt-3 text-sm leading-6 text-slate">
            Try a broader search or clear one of the filters to explore the full practice library.
          </p>
        </div>
      )}
    </div>
  );
}

