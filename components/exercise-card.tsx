"use client";

import { useEffect, useState } from "react";
import type { Exercise } from "@/data/exercises";
import { CodeTabs } from "@/components/code-tabs";
import { getStoredAnalyticsEvents, trackEvent } from "@/lib/analytics";

function hasCompletedExercise(exerciseId: string) {
  return getStoredAnalyticsEvents().some(
    (event) => event.type === "exercise_completed" && event.exerciseId === exerciseId
  );
}

export function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const [showSolution, setShowSolution] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setCompleted(hasCompletedExercise(exercise.id));
  }, [exercise.id]);

  return (
    <article className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-ink">{exercise.title}</h3>
          {completed ? (
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
              Completed
            </p>
          ) : null}
        </div>
        <span className="rounded-full bg-amber/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber">
          {exercise.difficulty}
        </span>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate">{exercise.prompt}</p>

      {(exercise.sampleInput || exercise.sampleOutput) && (
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {exercise.sampleInput ? (
            <div className="rounded-[1.25rem] bg-mist px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">Sample input</p>
              <pre className="mt-2 whitespace-pre-wrap text-sm leading-6 text-ink">{exercise.sampleInput}</pre>
            </div>
          ) : null}
          {exercise.sampleOutput ? (
            <div className="rounded-[1.25rem] bg-mist px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">Sample output</p>
              <pre className="mt-2 whitespace-pre-wrap text-sm leading-6 text-ink">{exercise.sampleOutput}</pre>
            </div>
          ) : null}
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          className="rounded-full border border-teal/20 bg-white px-5 py-2 text-sm font-semibold text-ink hover:border-teal/40 hover:text-teal"
          onClick={() => setShowHints((value) => !value)}
        >
          {showHints ? "Hide hints" : "Show hints"}
        </button>
        <button
          type="button"
          className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white hover:bg-teal"
          onClick={() => {
            setShowSolution((value) => !value);
            if (!completed) {
              setCompleted(true);
              trackEvent({
                type: "exercise_completed",
                lessonSlug: exercise.lessonSlug,
                exerciseId: exercise.id
              });
            }
          }}
        >
          {showSolution ? "Hide solution" : "Reveal solution"}
        </button>
      </div>

      {showHints ? (
        <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-ink">
          {exercise.hints.map((hint) => (
            <li key={hint}>{hint}</li>
          ))}
        </ul>
      ) : null}

      {showSolution ? (
        <div className="mt-5 rounded-[1.25rem] bg-[#f7fbfa] px-4 py-4 text-sm leading-6 text-ink">
          <p className="text-sm leading-7 text-ink">{exercise.solution}</p>

          {exercise.solutionNotes && exercise.solutionNotes.length > 0 ? (
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-ink">
              {exercise.solutionNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          ) : null}

          {exercise.solutionTabs && exercise.solutionTabs.length > 0 ? (
            <div className="mt-4">
              <CodeTabs
                title="Reference solution"
                tabs={exercise.solutionTabs.map((tab) => ({
                  label: tab.label,
                  language: tab.language,
                  code: tab.code,
                  description: tab.description
                }))}
              />
            </div>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
