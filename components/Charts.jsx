import { monthLabel, taka } from "@/lib/utils";


export function MonthlyBars({ rows, valueKey, format = (v) => v, empty = "No data yet" }) {
  if (!rows?.length) return <p className="py-10 text-center text-sm text-muted">{empty}</p>;
  const max = Math.max(...rows.map((r) => r[valueKey]), 1);
  return (
    <div className="flex h-56 items-end gap-3 overflow-x-auto pb-1" role="img" aria-label="Monthly bar chart">
      {rows.map((r) => (
        <div key={r.month} className="flex h-full min-w-[56px] flex-1 flex-col items-center justify-end gap-2">
          <span className="text-xs font-semibold">{format(r[valueKey])}</span>
          <div className="w-full max-w-[56px] rounded-t-lg bg-brand" style={{ height: `${Math.max(6, (r[valueKey] / max) * 150)}px` }} />
          <span className="text-xs text-muted">{monthLabel(r.month)}</span>
        </div>
      ))}
    </div>
  );
}
export const money = (v) => taka(v);
