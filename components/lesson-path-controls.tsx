"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

function storageKey(pathId: string) {
  return `algolens:path:${pathId}:completed`;
}

function readCompleted(pathId: string) {
  try {
    const raw = localStorage.getItem(storageKey(pathId));
    if (!raw) return new Set<string>();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set<string>();
    return new Set(parsed.filter((value) => typeof value === "string"));
  } catch {
    return new Set<string>();
  }
}

function writeCompleted(pathId: string, completed: Set<string>) {
  localStorage.setItem(storageKey(pathId), JSON.stringify(Array.from(completed)));
}

export function LessonPathControls({
  pathId,
  currentSlug,
  previousSlug,
  nextSlug,
  index,
  total
}: {
  pathId: string;
  currentSlug: string;
  previousSlug: string | null;
  nextSlug: string | null;
  index: number;
  total: number;
}) {
  const [completed, setCompleted] = useState<Set<string> | null>(null);

  useEffect(() => {
    setCompleted(readCompleted(pathId));
  }, [pathId]);

  const isComplete = useMemo(() => {
    if (!completed) return false;
    return completed.has(currentSlug);
  }, [completed, currentSlug]);

  return (
    <div className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate">Learning path</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-ink">
            Progress: {index + 1} / {total}
          </p>
          <p className="mt-2 text-sm text-slate">
            Path id: <span className="font-medium text-ink">{pathId}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            const next = new Set(completed ?? []);
            if (next.has(currentSlug)) next.delete(currentSlug);
            else next.add(currentSlug);
            writeCompleted(pathId, next);
            setCompleted(next);
          }}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            isComplete
              ? "bg-teal text-white hover:bg-ink"
              : "border border-teal/20 bg-white text-ink hover:border-teal/40 hover:text-teal"
          }`}
        >
          {isComplete ? "Marked complete" : "Mark complete"}
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-[1.25rem] bg-mist px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">Previous</p>
          {previousSlug ? (
            <Link
              href={`/paths/${pathId}/lessons/${previousSlug}`}
              className="mt-2 block text-sm font-semibold text-ink hover:text-teal"
            >
              Go to previous lesson
            </Link>
          ) : (
            <p className="mt-2 text-sm text-slate">You are at the beginning.</p>
          )}
        </div>
        <div className="rounded-[1.25rem] bg-mist px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">Next</p>
          {nextSlug ? (
            <Link
              href={`/paths/${pathId}/lessons/${nextSlug}`}
              className="mt-2 block text-sm font-semibold text-ink hover:text-teal"
            >
              Continue to next lesson
            </Link>
          ) : (
            <p className="mt-2 text-sm text-slate">You reached the end of this path.</p>
          )}
        </div>
      </div>
    </div>
  );
}

