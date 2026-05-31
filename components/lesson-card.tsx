import Link from "next/link";
import type { LessonMeta } from "@/lib/lessons";

export function LessonCard({ lesson }: { lesson: LessonMeta }) {
  return (
    <Link
      href={`/lessons/${lesson.slug}`}
      className="group rounded-[1.75rem] border border-teal/10 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-teal/30"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
          {lesson.category}
        </span>
        <span className="rounded-full bg-amber/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber">
          {lesson.difficulty}
        </span>
      </div>
      <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">{lesson.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate">{lesson.summary}</p>
      <p className="mt-5 text-sm font-medium text-ink/80">{lesson.whyItMatters}</p>
    </Link>
  );
}
