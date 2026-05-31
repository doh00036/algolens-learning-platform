import Link from "next/link";
import type { Topic } from "@/data/site";

export function TopicCard({ topic }: { topic: Topic }) {
  return (
    <Link
      href={`/topics/${topic.slug}`}
      className="card-sheen group rounded-[1.75rem] border border-teal/10 p-6 shadow-card transition-transform duration-200 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xl font-semibold text-ink">{topic.title}</p>
          <p className="mt-3 text-sm leading-6 text-slate">{topic.description}</p>
        </div>
        <span className="rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-teal">
          Explore
        </span>
      </div>
      <p className="mt-6 text-sm leading-6 text-ink/80">{topic.accent}</p>
    </Link>
  );
}
