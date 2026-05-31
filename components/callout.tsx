import type { ReactNode } from "react";

const styles: Record<
  "note" | "tip" | "warning",
  { shell: string; badge: string; label: string }
> = {
  note: {
    label: "Note",
    shell: "border-teal/10 bg-[#f8fcfb] text-ink",
    badge: "bg-teal/10 text-teal"
  },
  tip: {
    label: "Tip",
    shell: "border-teal/10 bg-mist text-ink",
    badge: "bg-ink/10 text-ink"
  },
  warning: {
    label: "Watch out",
    shell: "border-amber/20 bg-[#fff7eb] text-ink",
    badge: "bg-amber/15 text-amber"
  }
};

export function Callout({
  variant = "note",
  title,
  children
}: {
  variant?: "note" | "tip" | "warning";
  title?: string;
  children: ReactNode;
}) {
  const config = styles[variant];

  return (
    <aside className={`mt-6 rounded-[1.75rem] border p-6 shadow-card ${config.shell}`}>
      <div className="flex flex-wrap items-center gap-3">
        <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${config.badge}`}>
          {config.label}
        </span>
        {title ? <p className="text-sm font-semibold tracking-tight text-ink">{title}</p> : null}
      </div>
      <div className="prose mt-4 max-w-none text-sm leading-7 text-slate">{children}</div>
    </aside>
  );
}

