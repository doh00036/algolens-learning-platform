"use client";

import { useEffect, useMemo, useState } from "react";
import type { QuizQuestion } from "@/data/lesson-enhancements";
import { trackEvent } from "@/lib/analytics";

function scoreKey(lessonSlug: string) {
  return `algolens:quiz:${lessonSlug}:best`;
}

function readBestScore(lessonSlug: string) {
  try {
    const raw = localStorage.getItem(scoreKey(lessonSlug));
    if (!raw) return null;
    const value = JSON.parse(raw);
    return typeof value === "number" ? value : null;
  } catch {
    return null;
  }
}

function writeBestScore(lessonSlug: string, value: number) {
  localStorage.setItem(scoreKey(lessonSlug), JSON.stringify(value));
}

export function LessonQuiz({
  lessonSlug,
  questions
}: {
  lessonSlug: string;
  questions: QuizQuestion[];
}) {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [selected, setSelected] = useState<Record<number, "correct" | "incorrect" | null>>({});
  const [bestScore, setBestScore] = useState<number | null>(null);

  useEffect(() => {
    setBestScore(readBestScore(lessonSlug));
  }, [lessonSlug]);

  const currentScore = useMemo(() => {
    return Object.values(selected).filter((value) => value === "correct").length;
  }, [selected]);

  return (
    <div className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="eyebrow">Quick Quiz</span>
        <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate">
          <span className="rounded-full bg-mist px-3 py-2">
            Score: <span className="text-ink">{currentScore}</span> / {questions.length}
          </span>
          {bestScore !== null ? (
            <span className="rounded-full bg-mist px-3 py-2">
              Best: <span className="text-ink">{bestScore}</span> / {questions.length}
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {questions.map((question, index) => {
          const isRevealed = Boolean(revealed[index]);
          const status = selected[index] ?? null;

          return (
            <div key={question.question} className="rounded-[1.5rem] border border-teal/10 bg-[#fbfdfd] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                Question {index + 1}
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">{question.question}</h3>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    status === "correct"
                      ? "bg-teal text-white"
                      : "border border-teal/20 bg-white text-ink hover:border-teal/40 hover:text-teal"
                  }`}
                  onClick={() => {
                    setSelected((prev) => ({ ...prev, [index]: "correct" }));
                    setRevealed((prev) => ({ ...prev, [index]: true }));
                  }}
                >
                  I know it
                </button>
                <button
                  type="button"
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    status === "incorrect"
                      ? "bg-amber text-white"
                      : "border border-teal/20 bg-white text-ink hover:border-teal/40 hover:text-teal"
                  }`}
                  onClick={() => {
                    setSelected((prev) => ({ ...prev, [index]: "incorrect" }));
                    setRevealed((prev) => ({ ...prev, [index]: true }));
                  }}
                >
                  Not sure
                </button>
                <button
                  type="button"
                  className="rounded-full border border-teal/20 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-teal/40 hover:text-teal"
                  onClick={() => setRevealed((prev) => ({ ...prev, [index]: !prev[index] }))}
                >
                  {isRevealed ? "Hide answer" : "Show answer"}
                </button>
              </div>

              {isRevealed ? (
                <div className="mt-5 rounded-[1.25rem] bg-mist px-4 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate">Answer</p>
                  <p className="mt-2 text-sm leading-6 text-ink">{question.answer}</p>
                  <p className="mt-3 text-sm leading-6 text-slate">{question.explanation}</p>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.25rem] bg-mist px-5 py-4">
        <p className="text-sm text-slate">
          When you finish, your best score is saved in this browser for{" "}
          <span className="font-semibold text-ink">{lessonSlug}</span>.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="rounded-full border border-teal/20 bg-white px-5 py-2 text-sm font-semibold text-ink hover:border-teal/40 hover:text-teal"
            onClick={() => {
              setSelected({});
              setRevealed({});
            }}
          >
            Reset
          </button>
          <button
            type="button"
            className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white hover:bg-teal"
            onClick={() => {
              const value = currentScore;
              const best = readBestScore(lessonSlug);
              if (best === null || value > best) {
                writeBestScore(lessonSlug, value);
                setBestScore(value);
              }
              trackEvent({ type: "quiz_saved", lessonSlug, score: value });
            }}
          >
            Save score
          </button>
        </div>
      </div>
    </div>
  );
}
