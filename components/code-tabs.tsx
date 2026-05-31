"use client";

import { useId, useMemo, useState } from "react";

export type CodeTab = {
  label: string;
  language?: string;
  code: string;
  description?: string;
};

function normalizeWhitespace(value: string) {
  return value.replace(/\r\n/g, "\n").trimEnd();
}

export function CodeTabs({
  title,
  tabs
}: {
  title?: string;
  tabs?: CodeTab[];
}) {
  const groupId = useId();
  const safeTabs = useMemo(() => (tabs ?? []).filter((tab) => tab.code.trim().length > 0), [tabs]);
  const [active, setActive] = useState(0);
  const current = safeTabs[active] ?? safeTabs[0];

  if (safeTabs.length === 0) return null;

  return (
    <section className="mt-6 rounded-[1.75rem] border border-teal/10 bg-white p-6 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          {title ? (
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate">{title}</p>
          ) : null}
          {current.description ? (
            <p className="mt-2 text-sm leading-6 text-slate">{current.description}</p>
          ) : null}
        </div>

        {safeTabs.length > 1 ? (
          <div className="flex flex-wrap gap-2">
            {safeTabs.map((tab, index) => {
              const selected = index === active;
              return (
                <button
                  key={`${groupId}-${tab.label}`}
                  type="button"
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                    selected
                      ? "bg-ink text-white"
                      : "border border-teal/20 bg-white text-ink hover:border-teal/40 hover:text-teal"
                  }`}
                  onClick={() => setActive(index)}
                  aria-pressed={selected}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      <div className="mt-5 overflow-hidden rounded-[1.25rem] border border-teal/10 bg-ink">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
            {current.language ?? current.label}
          </p>
          <button
            type="button"
            className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(normalizeWhitespace(current.code));
              } catch {
                // Clipboard may be blocked; no-op.
              }
            }}
          >
            Copy
          </button>
        </div>
        <pre className="overflow-x-auto p-4 text-sm leading-7 text-white">
          <code>{normalizeWhitespace(current.code)}</code>
        </pre>
      </div>
    </section>
  );
}
