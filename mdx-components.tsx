import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/callout";
import { CodeTabs } from "@/components/code-tabs";
import { ComplexityTable } from "@/components/complexity-table";

export const mdxComponents: MDXComponents = {
  h2: (props) => <h2 className="mt-10 text-2xl font-semibold tracking-tight text-ink" {...props} />,
  h3: (props) => <h3 className="mt-8 text-xl font-semibold tracking-tight text-ink" {...props} />,
  p: (props) => <p className="mt-5 text-base leading-8 text-slate" {...props} />,
  ul: (props) => <ul className="mt-5 list-disc space-y-3 pl-6 text-base leading-8 text-slate" {...props} />,
  ol: (props) => <ol className="mt-5 list-decimal space-y-3 pl-6 text-base leading-8 text-slate" {...props} />,
  li: (props) => <li {...props} />,
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="mt-6 rounded-[1.25rem] border-l-4 border-teal bg-mist px-5 py-4 text-base leading-8 text-ink"
      {...props}
    />
  ),
  code: (props) => <code className="rounded bg-mist px-1.5 py-0.5 text-[0.95em] text-ink" {...props} />,
  pre: (props) => <pre className="mt-5 overflow-x-auto rounded-[1.25rem] bg-ink p-5 text-sm leading-7 text-white" {...props} />,
  table: (props) => (
    <table
      className="mt-6 w-full border-separate border-spacing-0 overflow-hidden rounded-[1.25rem] border border-teal/10 text-left text-sm"
      {...props}
    />
  ),
  thead: (props) => <thead className="bg-mist text-xs font-semibold uppercase tracking-[0.18em] text-slate" {...props} />,
  th: (props) => <th className="px-4 py-3" {...props} />,
  td: (props) => <td className="border-t border-teal/10 px-4 py-3 align-top text-slate" {...props} />,
  Callout,
  CodeTabs,
  ComplexityTable
};
