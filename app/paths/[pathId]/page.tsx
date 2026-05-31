import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { getPathById } from "@/data/learning-paths";
import { getAllLessons } from "@/lib/lessons";
import { toAbsoluteUrl } from "@/lib/site-config";

export async function generateMetadata({
  params
}: {
  params: Promise<{ pathId: string }>;
}): Promise<Metadata> {
  const { pathId } = await params;
  const path = getPathById(pathId);
  if (!path) return { title: "Path not found" };

  return {
    title: path.title,
    description: path.description,
    alternates: { canonical: `/paths/${path.id}` },
    openGraph: {
      title: `${path.title} | AlgoLens`,
      description: path.description,
      url: toAbsoluteUrl(`/paths/${path.id}`)
    }
  };
}

export default async function PathPage({
  params
}: {
  params: Promise<{ pathId: string }>;
}) {
  const { pathId } = await params;
  const path = getPathById(pathId);
  if (!path) notFound();

  const lessons = await getAllLessons();
  const lessonBySlug = new Map(lessons.map((lesson) => [lesson.slug, lesson]));
  const items = path.lessonSlugs.map((slug) => lessonBySlug.get(slug)).filter(Boolean);

  return (
    <div className="section-shell py-20">
      <Link href="/learning-paths" className="text-sm font-semibold text-teal hover:text-ink">
        Back to learning paths
      </Link>

      <div className="mt-8 rounded-[2rem] border border-teal/10 bg-white p-8 shadow-card md:p-12">
        <span className="eyebrow">Learning path</span>
        <h1 className="font-heading mt-5 text-4xl font-semibold tracking-tight text-ink md:text-6xl">
          {path.title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate">{path.description}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href={`/paths/${path.id}/lessons/${path.lessonSlugs[0]}`}
            className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-teal"
          >
            Start path
          </Link>
          <form
            action={async () => {
              "use server";
              redirect(`/paths/${path.id}/lessons/${path.lessonSlugs[0]}`);
            }}
          >
            <button
              type="submit"
              className="rounded-full border border-teal/20 bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-teal/40 hover:text-teal"
            >
              Restart from beginning
            </button>
          </form>
        </div>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {items.map((lesson, index) => (
          <Link
            key={lesson!.slug}
            href={`/paths/${path.id}/lessons/${lesson!.slug}`}
            className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card transition hover:-translate-y-1 hover:border-teal/30"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">
              Lesson {index + 1} of {items.length}
            </p>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink">{lesson!.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate">{lesson!.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

