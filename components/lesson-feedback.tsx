"use client";

import { useMemo, useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Rating = "up" | "down" | null;

function feedbackKey(lessonSlug: string) {
  return `algolens:feedback:${lessonSlug}`;
}

function readFeedback(lessonSlug: string) {
  try {
    const raw = localStorage.getItem(feedbackKey(lessonSlug));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { rating: Rating; note: string } | null;
    if (!parsed) return null;
    return {
      rating: parsed.rating ?? null,
      note: typeof parsed.note === "string" ? parsed.note : ""
    };
  } catch {
    return null;
  }
}

function writeFeedback(lessonSlug: string, value: { rating: Rating; note: string }) {
  localStorage.setItem(feedbackKey(lessonSlug), JSON.stringify(value));
}

export function LessonFeedback({ lessonSlug }: { lessonSlug: string }) {
  const initial = useMemo(() => readFeedback(lessonSlug), [lessonSlug]);
  const [rating, setRating] = useState<Rating>(initial?.rating ?? null);
  const [note, setNote] = useState(initial?.note ?? "");
  const [saved, setSaved] = useState(false);

  return (
    <section className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
      <span className="eyebrow">Feedback</span>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink">Help improve this lesson</h3>
      <p className="mt-3 text-sm leading-6 text-slate">
        This saves locally in your browser for now. Later we can connect it to a backend or GitHub issues.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            rating === "up"
              ? "bg-teal text-white"
              : "border border-teal/20 bg-white text-ink hover:border-teal/40 hover:text-teal"
          }`}
          onClick={() => {
            setRating("up");
            setSaved(false);
          }}
          aria-pressed={rating === "up"}
        >
          Helpful
        </button>
        <button
          type="button"
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            rating === "down"
              ? "bg-amber text-white"
              : "border border-teal/20 bg-white text-ink hover:border-teal/40 hover:text-teal"
          }`}
          onClick={() => {
            setRating("down");
            setSaved(false);
          }}
          aria-pressed={rating === "down"}
        >
          Needs work
        </button>
      </div>

      <label className="mt-6 block">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate">
          What should we improve?
        </span>
        <textarea
          value={note}
          onChange={(event) => {
            setNote(event.target.value);
            setSaved(false);
          }}
          rows={4}
          className="mt-3 w-full resize-y rounded-[1.25rem] border border-teal/15 bg-[#fbfdfd] px-4 py-3 text-sm leading-6 text-ink placeholder:text-slate/70 outline-none focus:border-teal/35"
          placeholder="Example: add more real-world examples, show the tradeoffs more clearly, add a full working project snippet…"
        />
      </label>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white hover:bg-teal"
          onClick={() => {
            writeFeedback(lessonSlug, { rating, note });
            setSaved(true);
            trackEvent({ type: "feedback_saved", lessonSlug, rating });
          }}
        >
          Save feedback
        </button>
        <button
          type="button"
          className="rounded-full border border-teal/20 bg-white px-5 py-2 text-sm font-semibold text-ink hover:border-teal/40 hover:text-teal"
          onClick={async () => {
            const payload = JSON.stringify({ lessonSlug, rating, note }, null, 2);
            try {
              await navigator.clipboard.writeText(payload);
              setSaved(true);
            } catch {
              // no-op
            }
          }}
        >
          Copy as JSON
        </button>
        {saved ? <p className="text-sm font-semibold text-teal">Saved.</p> : <span />}
      </div>
    </section>
  );
}
