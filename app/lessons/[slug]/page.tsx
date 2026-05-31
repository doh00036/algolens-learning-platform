import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonDiagramVisual } from "@/components/lesson-diagram-visual";
import { ExerciseCard } from "@/components/exercise-card";
import { LessonQuiz } from "@/components/lesson-quiz";
import { LessonFeedback } from "@/components/lesson-feedback";
import { lessonEnhancements } from "@/data/lesson-enhancements";
import { exercisesForLesson } from "@/data/exercises";
import { getAllLessons, getLessonBySlug } from "@/lib/lessons";
import { toAbsoluteUrl } from "@/lib/site-config";

export async function generateStaticParams() {
  const lessons = await getAllLessons();
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = await getLessonBySlug(slug);

  if (!lesson) {
    return {
      title: "Lesson not found"
    };
  }

  return {
    title: lesson.title,
    description: lesson.summary,
    alternates: {
      canonical: `/lessons/${lesson.slug}`
    },
    openGraph: {
      title: `${lesson.title} | AlgoLens`,
      description: lesson.summary,
      url: toAbsoluteUrl(`/lessons/${lesson.slug}`)
    }
  };
}

export default async function LessonDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = await getLessonBySlug(slug);
  const lessons = await getAllLessons();

  if (!lesson) {
    notFound();
  }

  const enhancement = lessonEnhancements[slug];
  const lessonIndex = lessons.findIndex((item) => item.slug === lesson.slug);
  const previousLesson = lessonIndex > 0 ? lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < lessons.length - 1 ? lessons[lessonIndex + 1] : null;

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
      : lesson.realWorldExamples.map((example, index) => ({
          title: `Example ${index + 1}`,
          description: example,
          whyItFits: "This case follows the same structural idea as the lesson topic."
        }));

  const languageExamples = enhancement?.languageExamples ?? [];
  const quizQuestions = enhancement?.quizQuestions ?? [];
  const studyNotes = enhancement?.studyNotes ?? [];
  const exercises = exercisesForLesson(lesson.slug);

  const related = lessons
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
        <Link href="/topics" className="text-sm font-semibold text-teal hover:text-ink">
          Back to topics
        </Link>
        <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate">
          <a href="#concept" className="rounded-full bg-white px-3 py-2 hover:text-teal">
            Concept
          </a>
          <a href="#visual" className="rounded-full bg-white px-3 py-2 hover:text-teal">
            Visual
          </a>
          <a href="#examples" className="rounded-full bg-white px-3 py-2 hover:text-teal">
            Examples
          </a>
          <a href="#levels" className="rounded-full bg-white px-3 py-2 hover:text-teal">
            Levels
          </a>
          <a href="#code" className="rounded-full bg-white px-3 py-2 hover:text-teal">
            Code
          </a>
          <a href="#quiz" className="rounded-full bg-white px-3 py-2 hover:text-teal">
            Quiz
          </a>
          <a href="#practice" className="rounded-full bg-white px-3 py-2 hover:text-teal">
            Practice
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
              Lesson snapshot
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-white px-4 py-3">
                <p className="text-slate">Difficulty</p>
                <p className="mt-1 font-semibold text-ink">{lesson.difficulty}</p>
              </div>
              <div className="rounded-2xl bg-white px-4 py-3">
                <p className="text-slate">Category</p>
                <p className="mt-1 font-semibold text-ink">{lesson.category}</p>
              </div>
              <div className="rounded-2xl bg-white px-4 py-3">
                <p className="text-slate">Reading time</p>
                <p className="mt-1 font-semibold text-ink">{lesson.readingTimeMinutes} min</p>
              </div>
              <div className="rounded-2xl bg-white px-4 py-3">
                <p className="text-slate">Lesson progress</p>
                <p className="mt-1 font-semibold text-ink">
                  {lessonIndex + 1} / {lessons.length}
                </p>
              </div>
            </div>

            {lesson.learningGoals && lesson.learningGoals.length > 0 ? (
              <div className="mt-4 rounded-2xl bg-white px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">
                  Learning goals
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-ink">
                  {lesson.learningGoals.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </ul>
              </div>
            ) : null}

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

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-8">
          <article
            id="concept"
            className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card"
          >
            <span className="eyebrow">What it is</span>
            <div className="mt-2">{lesson.content}</div>
          </article>

          {(lesson.beginnerFocus || lesson.intermediateFocus) && (
            <article
              id="levels"
              className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card"
            >
              <span className="eyebrow">Beginner To Intermediate</span>
              <div className="mt-5 grid gap-5 lg:grid-cols-2">
                <div className="rounded-[1.25rem] bg-[#f8fcfb] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                    Beginner focus
                  </p>
                  <p className="mt-3 text-sm leading-7 text-ink">
                    {lesson.beginnerFocus ??
                      "Start by understanding the shape of the structure and the one or two core operations it is best at."}
                  </p>
                </div>
                <div className="rounded-[1.25rem] bg-[#fff7eb] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">
                    Intermediate focus
                  </p>
                  <p className="mt-3 text-sm leading-7 text-ink">
                    {lesson.intermediateFocus ??
                      "Then move into tradeoffs, scaling concerns, and how the same idea appears inside larger systems."}
                  </p>
                </div>
              </div>
            </article>
          )}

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

          <article
            id="practice"
            className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card"
          >
            <span className="eyebrow">Practice prompt</span>
            <p className="mt-5 text-base leading-8 text-slate">{lesson.practice}</p>
          </article>

          {exercises.length > 0 ? (
            <article className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="eyebrow">Exercises</span>
                <Link
                  href="/practice"
                  className="text-sm font-semibold text-teal hover:text-ink"
                >
                  View all practice
                </Link>
              </div>

              <div className="mt-6 grid gap-6">
                {exercises.slice(0, 2).map((exercise) => (
                  <ExerciseCard key={exercise.id} exercise={exercise} />
                ))}
              </div>

              {exercises.length > 2 ? (
                <p className="mt-6 text-sm leading-6 text-slate">
                  More exercises for this topic are available on the practice page.
                </p>
              ) : null}
            </article>
          ) : null}

          <LessonFeedback lessonSlug={lesson.slug} />
        </section>

        <aside className="space-y-8">
          <article
            id="visual"
            className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card"
          >
            <span className="eyebrow">Visual walkthrough</span>
            <div className="lesson-diagram mt-5 rounded-[1.5rem] border border-teal/10 p-5">
              <div className="mb-5 rounded-[1.25rem] border border-teal/10 bg-[#f7fbfa] p-4">
                <LessonDiagramVisual slug={lesson.slug} />
              </div>
              <div className="space-y-4">
                {lesson.visual.map((point, index) => (
                  <div key={point} className="grid grid-cols-[40px_1fr] gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
                        {index + 1}
                      </div>
                      {index < lesson.visual.length - 1 ? (
                        <div className="mt-2 h-full w-px min-h-10 bg-teal/20" />
                      ) : null}
                    </div>
                    <div className="rounded-[1.25rem] bg-white/90 px-4 py-4 text-sm leading-6 text-ink">
                      {point}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
            <span className="eyebrow">Real-world use</span>
            <p className="mt-5 text-base leading-8 text-slate">{lesson.useCase}</p>
          </article>

          <article
            id="examples"
            className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card"
          >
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
            <span className="eyebrow">When to use it</span>
            <ul className="mt-5 space-y-3">
              {lesson.whenToUse.map((item) => (
                <li
                  key={item}
                  className="rounded-[1.25rem] bg-[#f8fcfb] px-4 py-4 text-sm leading-6 text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
            <span className="eyebrow">Common pitfalls</span>
            <ul className="mt-5 space-y-3">
              {lesson.pitfalls.map((item) => (
                <li
                  key={item}
                  className="rounded-[1.25rem] bg-[#fff7eb] px-4 py-4 text-sm leading-6 text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>

          {lesson.performanceNotes && lesson.performanceNotes.length > 0 ? (
            <article className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
              <span className="eyebrow">Performance Notes</span>
              <ul className="mt-5 space-y-3">
                {lesson.performanceNotes.map((item) => (
                  <li
                    key={item}
                    className="rounded-[1.25rem] bg-[#eef4f3] px-4 py-4 text-sm leading-6 text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ) : null}

          <article className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
            <span className="eyebrow">Key takeaway</span>
            <p className="mt-5 rounded-[1.25rem] bg-mist px-4 py-4 text-sm leading-6 text-ink">
              {lesson.takeaway}
            </p>
          </article>

          <article className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
            <span className="eyebrow">Keep learning</span>
            <div className="mt-5 space-y-3">
              {related.length > 0 ? (
                related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/lessons/${item.slug}`}
                    className="block rounded-[1.25rem] bg-mist px-4 py-4 text-sm font-medium text-ink hover:text-teal"
                  >
                    {item.title}
                  </Link>
                ))
              ) : (
                <p className="text-sm leading-6 text-slate">
                  More related lessons will appear here as the library grows.
                </p>
              )}
            </div>
          </article>
        </aside>
      </div>

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate">
            Previous lesson
          </p>
          {previousLesson ? (
            <Link href={`/lessons/${previousLesson.slug}`} className="mt-3 block hover:text-teal">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                {previousLesson.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate">{previousLesson.summary}</p>
            </Link>
          ) : (
            <p className="mt-3 text-sm leading-6 text-slate">
              You&apos;re at the beginning of the current lesson sequence.
            </p>
          )}
        </div>

        <div className="rounded-[1.75rem] border border-teal/10 bg-white p-7 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate">Next lesson</p>
          {nextLesson ? (
            <Link href={`/lessons/${nextLesson.slug}`} className="mt-3 block hover:text-teal">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">{nextLesson.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate">{nextLesson.summary}</p>
            </Link>
          ) : (
            <p className="mt-3 text-sm leading-6 text-slate">
              This is the last lesson in the current sequence for now.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
