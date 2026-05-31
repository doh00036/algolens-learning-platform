export type AnalyticsEvent =
  | { type: "page_view"; path: string }
  | { type: "exercise_completed"; lessonSlug: string; exerciseId: string }
  | { type: "quiz_saved"; lessonSlug: string; score: number }
  | { type: "feedback_saved"; lessonSlug: string; rating: "up" | "down" | null };

const queueKey = "algolens:analytics:events";
const pageViewsKey = "algolens:analytics:page-views";

function safeJsonParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function trackEvent(event: AnalyticsEvent) {
  if (typeof window === "undefined") return;

  try {
    const queue = safeJsonParse<AnalyticsEvent[]>(localStorage.getItem(queueKey), []);
    queue.push(event);
    localStorage.setItem(queueKey, JSON.stringify(queue.slice(-250)));

    if (event.type === "page_view") {
      const views = safeJsonParse<Record<string, number>>(localStorage.getItem(pageViewsKey), {});
      views[event.path] = (views[event.path] ?? 0) + 1;
      localStorage.setItem(pageViewsKey, JSON.stringify(views));
    }
  } catch {
    // Analytics is best-effort only.
  }

  window.dispatchEvent(new CustomEvent("algolens:analytics", { detail: event }));
}

export function getStoredPageViews() {
  if (typeof window === "undefined") return {};
  return safeJsonParse<Record<string, number>>(localStorage.getItem(pageViewsKey), {});
}

export function getStoredAnalyticsEvents() {
  if (typeof window === "undefined") return [];
  return safeJsonParse<AnalyticsEvent[]>(localStorage.getItem(queueKey), []);
}
