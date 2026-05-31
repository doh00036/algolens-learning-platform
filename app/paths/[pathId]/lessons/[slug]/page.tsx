import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonPathControls } from "@/components/lesson-path-controls";
import { LessonQuiz } from "@/components/lesson-quiz";
import { getPathById } from "@/data/learning-paths";
import { lessonEnhancements } from "@/data/lesson-enhancements";
import { getAllLessons, getLessonBySlug } from "@/lib/lessons";
import { toAbsoluteUrl } from "@/lib/site-config";

export async function generateStaticParams() {
  const lessons = await getAllLessons();
  const slugs = lessons.map((lesson) => lesson.slug);
  return slugs.flatMap((slug) => [
    { pathId: "start-from-zero", slug },
    { pathId: "real-systems-mindset", slug },
    { pathId: "creative-algorithms", slug }
  ]);
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ pathId: string; slug: string }>;
}): Promise<Metadata> {
  const { pathId, slug } = await params;
  const lesson = await getLessonBySlug(slug);
  const path = getPathById(pathId);

  if (!lesson || !path) return { title: "Lesson not found" };

  return {
    title: `${lesson.title} (${path.title})`,
    description: lesson.summary,
    alternates: { canonical: `/paths/${path.id}/lessons/${lesson.slug}` },
    openGraph: {
      title: `${lesson.title} | ${path.title} | AlgoLens`,
      description: lesson.summary,
      url: toAbsoluteUrl(`/paths/${path.id}/lessons/${lesson.slug}`)
    }
  };
}

export default async function PathLessonPage({
  params
}: {
  params: Promise<{ pathId: string; slug: string }>;
}) {
  const { pathId, slug } = await params;
  const path = getPathById(pathId);
  if (!path) notFound();

  if (!path.lessonSlugs.includes(slug)) {
    notFound();
  }

  const lesson = await getLessonBySlug(slug);
  const allLessons = await getAllLessons();
  if (!lesson) notFound();

  const enhancement = lessonEnhancements[slug];
  const languageExamples = enhancement?.languageExamples ?? [];
  const quizQuestions = enhancement?.quizQuestions ?? [];
  const studyNotes = enhancement?.studyNotes ?? [];

  const index = path.lessonSlugs.indexOf(slug);
  const previousSlug = index > 0 ? path.lessonSlugs[index - 1] : null;
  const nextSlug = index < path.lessonSlugs.length - 1 ? path.lessonSlugs[index + 1] : null;

  const codeExamples =
    lesson.codeExamples && lesson.codeExamples.length > 0
      ? lesson.codeExamples
      : [
          {
            title: "Core example",
            level: lesson.difficulty,
            scenario: "A simple example to anchor the main idea before moving into larger use cases.",
            code: lesson.code,
            explanation: [
              "Read the structure first before focusing on syntax.",
              "Notice which operation is the key behavior in this example.",
              "Then connect that operation back to the real-world cases shown on the page."
            ]
          }
        ];

  const realWorldCases =
    lesson.realWorldCases && lesson.realWorldCases.length > 0
      ? lesson.realWorldCases
      : lesson.realWorldExamples.map((example, i) => ({
          title: `Example ${i + 1}`,
          description: example,
          whyItFits: "This case follows the same structural idea as the lesson topic."
        }));

  const related = allLessons
    .filter((item) => item.slug !== lesson.slug)
    .map((item) => {
      const itemTags = item.tags ?? [];
      const lessonTags = lesson.tags ?? [];
      const sharedTags = itemTags.filter((tag) => lessonTags.includes(tag)).length;
      const categoryBonus = item.category === lesson.category ? 2 : 0;
      return { item, score: sharedTags + categoryBonus };
    })
    .sort((a, b) => b.score - a.score)
    .filter((entry) => entry.score > 0)
    .slice(0, 3)
    .map((entry) => entry.item);

  return (
    <div className="section-shell py-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href={`/paths/${path.id}`} className="text-sm font-semibold text-teal hover:text-ink">
          Back to path
        </Link>
        <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate">
          <a href="#concept" className="rounded-full bg-white px-3 py-2 hover:text-teal">
            Concept
          </a>
          <a href="#code" className="rounded-full bg-white px-3 py-2 hover:text-teal">
            Code
          </a>
          <a href="#quiz" className="rounded-full bg-white px-3 py-2 hover:text-teal">
            Quiz
          </a>
        </div>
      </div>

      <div className="mt-8 rounded-[2rem] border border-teal/10 bg-white p-8 shadow-card md:p-12">
        <div className="flex flex-wrap gap-3">
          <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
            {lesson.category}
          </span>
          <span className="rounded-full bg-amber/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber">
            {lesson.difficulty}
          </span>
        </div>

        <h1 className="font-heading mt-6 text-4xl font-semibold tracking-tight text-ink md:text-6xl">
          {lesson.title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate">{lesson.summary}</p>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
          <p className="max-w-3xl rounded-[1.5rem] bg-mist px-5 py-4 text-sm leading-6 text-ink">
            {lesson.whyItMatters}
          </p>

          <div className="rounded-[1.5rem] border border-teal/10 bg-[#f8fcfb] px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">
              Path snapshot
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-white px-4 py-3">
                <p className="text-slate">Reading time</p>
                <p className="mt-1 font-semibold text-ink">{lesson.readingTimeMinutes} min</p>
              </div>
              <div className="rounded-2xl bg-white px-4 py-3">
                <p className="text-slate">Path progress</p>
                <p className="mt-1 font-semibold text-ink">
                  {index + 1} / {path.lessonSlugs.length}
                </p>
              </div>
            </div>

            {studyNotes.length > 0 ? (
              <div className="mt-4 rounded-2xl bg-white px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">
                  Study notes
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-ink">
                  {studyNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-10">
        <LessonPathControls
          pathId={path.id}
          currentSlug={lesson.slug}
          previousSlug={previousSlug}
          nextSlug={nextSlug}
          index={index}
          total={path.lessonSlugs.length}
        />
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-8">
          <article
            id="concept"
            className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card"
          >
            <span className="eyebrow">What it is</span>
            <div className="mt-2">{lesson.content}</div>
          </article>

          <article
            id="code"
            className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card"
          >
            <span className="eyebrow">Code Examples</span>
            <div className="mt-5 space-y-8">
              {codeExamples.map((example) => (
                <div
                  key={example.title}
                  className="rounded-[1.5rem] border border-teal/10 bg-[#fbfdfd] p-5"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl font-semibold tracking-tight text-ink">{example.title}</h3>
                    <span className="rounded-full bg-amber/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber">
                      {example.level}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate">{example.scenario}</p>
                  <pre className="mt-5 overflow-x-auto rounded-[1.25rem] bg-ink p-5 text-sm leading-7 text-white">
                    <code>{example.code}</code>
                  </pre>
                  <div className="mt-5 space-y-3">
                    {example.explanation.map((point) => (
                      <div
                        key={point}
                        className="rounded-[1rem] bg-white px-4 py-4 text-sm leading-6 text-ink"
                      >
                        {point}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>

          {languageExamples.length > 0 ? (
            <article className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
              <span className="eyebrow">Python, Java, C#</span>
              <div className="mt-5 space-y-8">
                {languageExamples.map((example) => (
                  <div
                    key={`${example.language}-${example.title}`}
                    className="rounded-[1.5rem] border border-teal/10 bg-[#fbfdfd] p-5"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-semibold tracking-tight text-ink">{example.title}</h3>
                      <span className="rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                        {example.language}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate">{example.scenario}</p>
                    <pre className="mt-5 overflow-x-auto rounded-[1.25rem] bg-ink p-5 text-sm leading-7 text-white">
                      <code>{example.code}</code>
                    </pre>
                    <div className="mt-5 space-y-3">
                      {example.explanation.map((point) => (
                        <div
                          key={point}
                          className="rounded-[1rem] bg-white px-4 py-4 text-sm leading-6 text-ink"
                        >
                          {point}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ) : null}

          {quizQuestions.length > 0 ? (
            <div id="quiz">
              <LessonQuiz lessonSlug={lesson.slug} questions={quizQuestions} />
            </div>
          ) : null}

          <article className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
            <span className="eyebrow">Practice prompt</span>
            <p className="mt-5 text-base leading-8 text-slate">{lesson.practice}</p>
          </article>
        </section>

        <aside className="space-y-8">
          <article className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
            <span className="eyebrow">Real-world examples</span>
            <div className="mt-5 space-y-3">
              {realWorldCases.map((example) => (
                <div key={example.title} className="rounded-[1.25rem] bg-mist px-4 py-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">
                    {example.title}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-ink">{example.description}</p>
                  <p className="mt-3 text-sm leading-6 text-slate">{example.whyItFits}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
            <span className="eyebrow">Related lessons</span>
            <div className="mt-5 space-y-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/paths/${path.id}/lessons/${item.slug}`}
                  className="block rounded-[1.25rem] bg-mist px-4 py-4 text-sm font-medium text-ink hover:text-teal"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </article>
        </aside>
      </div>
    </div>
  );
}
