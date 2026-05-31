"use client";

import { useEffect, useMemo, useState } from "react";
import type { Exercise } from "@/data/exercises";
import { getStoredAnalyticsEvents, getStoredPageViews } from "@/lib/analytics";

type LessonIndexEntry = { slug: string; title: string };

export function PracticeProgressPanel({
  exercises,
  lessons
}: {
  exercises: Exercise[];
  lessons: LessonIndexEntry[];
}) {
  const [hydrated, setHydrated] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [pageViews, setPageViews] = useState<Record<string, number>>({});

  useEffect(() => {
    const events = getStoredAnalyticsEvents();
    const completed = events
      .filter(
        (event): event is Extract<(typeof events)[number], { type: "exercise_completed" }> =>
          event.type === "exercise_completed"
      )
      .map((event) => event.exerciseId);

    setCompletedIds(Array.from(new Set(completed)));
    setPageViews(getStoredPageViews());
    setHydrated(true);
  }, []);

  const lessonTitleBySlug = useMemo(() => {
    return new Map(lessons.map((lesson) => [lesson.slug, lesson.title]));
  }, [lessons]);

  const completedExercises = useMemo(
    () => exercises.filter((exercise) => completedIds.includes(exercise.id)),
    [completedIds, exercises]
  );

  const remainingExercises = useMemo(
    () => exercises.filter((exercise) => !completedIds.includes(exercise.id)),
    [completedIds, exercises]
  );

  const recommended = useMemo(() => {
    const sorted = [...remainingExercises].sort((a, b) => {
      const diffScore = a.difficulty === b.difficulty ? 0 : a.difficulty === "Beginner" ? -1 : 1;
      if (diffScore !== 0) return diffScore;
      return a.lessonSlug.localeCompare(b.lessonSlug);
    });
    return sorted.slice(0, 3);
  }, [remainingExercises]);

  const completionRate =
    exercises.length === 0 ? 0 : Math.round((completedExercises.length / exercises.length) * 100);

  const topPages = useMemo(() => {
    return Object.entries(pageViews)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
  }, [pageViews]);

  return (
    <section className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="eyebrow">Practice progress</span>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink">Keep the learning loop moving</h3>
        </div>
        <div className="rounded-full bg-mist px-4 py-2 text-sm font-semibold text-ink">
          {hydrated ? `${completionRate}% complete` : "Loading progress..."}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-[1.25rem] bg-[#f8fcfb] px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">Completed</p>
          <p className="mt-3 text-3xl font-semibold text-ink">{completedExercises.length}</p>
        </div>
        <div className="rounded-[1.25rem] bg-[#fff7eb] px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">Remaining</p>
          <p className="mt-3 text-3xl font-semibold text-ink">{remainingExercises.length}</p>
        </div>
        <div className="rounded-[1.25rem] bg-mist px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">Lessons covered</p>
          <p className="mt-3 text-3xl font-semibold text-ink">{new Set(completedExercises.map((item) => item.lessonSlug)).size}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate">Recommended next</p>
          <div className="mt-4 space-y-3">
            {recommended.length > 0 ? (
              recommended.map((exercise) => (
                <div key={exercise.id} className="rounded-[1.25rem] bg-mist px-4 py-4">
                  <p className="text-sm font-semibold text-ink">{exercise.title}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate">
                    {lessonTitleBySlug.get(exercise.lessonSlug) ?? exercise.lessonSlug} •{" "}
                    {exercise.difficulty}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm leading-6 text-slate">
                You have completed everything here. Add more exercises to grow this section.
              </p>
            )}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate">Continue learning</p>
          <div className="mt-4 space-y-3">
            {completedExercises.length > 0 ? (
              completedExercises.slice(-3).reverse().map((exercise) => (
                <div key={exercise.id} className="rounded-[1.25rem] border border-teal/10 px-4 py-4">
                  <p className="text-sm font-semibold text-ink">{exercise.title}</p>
                  <p className="mt-2 text-xs text-slate">
                    Completed in {lessonTitleBySlug.get(exercise.lessonSlug) ?? exercise.lessonSlug}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm leading-6 text-slate">
                Start with one beginner exercise and build momentum from there.
              </p>
            )}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate">Top pages</p>
          <div className="mt-4 space-y-3">
            {topPages.length > 0 ? (
              topPages.map(([path, count]) => (
                <div key={path} className="rounded-[1.25rem] border border-teal/10 px-4 py-4">
                  <p className="text-sm font-semibold text-ink">{path}</p>
                  <p className="mt-2 text-xs text-slate">{count} view{count === 1 ? "" : "s"}</p>
                </div>
              ))
            ) : (
              <p className="text-sm leading-6 text-slate">
                Page view data will appear here once learners start browsing.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
