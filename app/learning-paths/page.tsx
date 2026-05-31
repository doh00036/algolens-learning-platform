import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { learningPaths } from "@/data/learning-paths";

export const metadata: Metadata = {
  title: "Learning Paths",
  description:
    "Follow guided AlgoLens paths for beginners, practical systems thinking, and creative algorithm learning."
};

export default function LearningPathsPage() {
  return (
    <div className="section-shell py-20">
      <SectionHeading
        eyebrow="Learning paths"
        title="Choose a route that matches how you want to learn"
        copy="AlgoLens can support interview prep, practical systems thinking, or a more creative path into algorithms."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {learningPaths.map((path) => (
          <div key={path.title} className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">{path.title}</h2>
            <p className="mt-4 text-sm leading-6 text-slate">{path.description}</p>
            <ul className="mt-6 space-y-3">
              {path.lessonSlugs.map((step, index) => (
                <li key={step} className="flex items-center gap-3 text-sm text-ink">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mist font-semibold text-teal">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <Link
              href={`/paths/${path.id}`}
              className="mt-8 inline-flex rounded-full border border-teal/20 px-4 py-2 text-sm font-semibold text-ink hover:border-teal/40 hover:text-teal"
            >
              Open path
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
