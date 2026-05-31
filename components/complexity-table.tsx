export type ComplexityRow = {
  operation: string;
  time: string;
  space?: string;
  note?: string;
};

export function ComplexityTable({
  title = "Complexity cheat-sheet",
  rows
}: {
  title?: string;
  rows: ComplexityRow[];
}) {
  if (!rows || rows.length === 0) return null;

  return (
    <section className="mt-6 rounded-[1.75rem] border border-teal/10 bg-white p-6 shadow-card">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate">{title}</p>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-[560px] w-full border-separate border-spacing-0 overflow-hidden rounded-[1.25rem] border border-teal/10">
          <thead>
            <tr className="bg-mist text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate">
              <th className="px-4 py-3">Operation</th>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Space</th>
              <th className="px-4 py-3">Notes</th>
            </tr>
          </thead>
          <tbody className="text-sm leading-6 text-ink">
            {rows.map((row) => (
              <tr key={row.operation} className="border-t border-teal/10">
                <td className="px-4 py-3 font-medium">{row.operation}</td>
                <td className="px-4 py-3">{row.time}</td>
                <td className="px-4 py-3">{row.space ?? "—"}</td>
                <td className="px-4 py-3 text-slate">{row.note ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

